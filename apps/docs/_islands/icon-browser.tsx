import React, { useState, useMemo, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { useVirtualizer } from '@tanstack/react-virtual';
import Fuse from 'fuse.js';
import * as TablerIcons from '@clearcompany/clearco-ui/icons';
import iconCategories from '../_data/iconCategories.js';
import iconMetadata from '../_data/iconMetadata.js';

// Helper: Get all Tabler icons dynamically
function getAllTablerIcons(): string[] {
  return Object.keys(TablerIcons)
    .filter(key => key.startsWith('Icon'))
    .sort();
}

// Helper: Auto-categorize icons based on naming patterns
function autoCategorizeIcon(iconName: string): string {
  const name = iconName.replace('Icon', '').toLowerCase();

  if (name.startsWith('brand')) return 'brands';
  if (name.includes('arrow')) return 'arrows';
  if (name.includes('chart') || name.includes('graph')) return 'charts';
  if (name.includes('device') || name.includes('phone') || name.includes('tablet')) return 'devices';
  if (name.includes('file') || name.includes('folder') || name.includes('document')) return 'files';
  if (name.includes('mail') || name.includes('message') || name.includes('chat')) return 'communication';
  if (name.includes('user') || name.includes('users') || name.includes('people')) return 'users';
  if (name.includes('star') || name.includes('heart') || name.includes('thumb')) return 'social';
  if (name.includes('settings') || name.includes('tool') || name.includes('wrench')) return 'settings';
  if (name.includes('circle') || name.includes('square') || name.includes('triangle')) return 'shapes';
  if (name.includes('check') || name.includes('x') || name.includes('alert') || name.includes('warning')) return 'status';

  return 'other';
}

// Helper: Build auto-generated categories from all icons
function buildAutoCategories(): Record<string, { id: string; name: string; icons: string[] }> {
  const allIcons = getAllTablerIcons();
  const categorized: Record<string, string[]> = {};

  allIcons.forEach(iconName => {
    const category = autoCategorizeIcon(iconName);
    if (!categorized[category]) {
      categorized[category] = [];
    }
    categorized[category].push(iconName);
  });

  const categories: Record<string, { id: string; name: string; icons: string[] }> = {};
  Object.entries(categorized).forEach(([id, icons]) => {
    categories[id] = {
      id,
      name: id.charAt(0).toUpperCase() + id.slice(1),
      icons: icons.sort(),
    };
  });

  return categories;
}

interface IconBrowserProps {
  /**
   * Initial category to display
   */
  initialCategory?: string;

  /**
   * Icon size options
   */
  sizeOptions?: number[];
}

interface IconSearchResult {
  iconName: string;
  matchedOn?: string; // What field matched (name, tag, alias, description)
  score?: number;
}

function IconBrowser({ initialCategory = 'all', sizeOptions = [16, 20, 24, 32, 48] }: IconBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSize, setSelectedSize] = useState(24);
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);
  const [showAllIcons, setShowAllIcons] = useState(false);
  const parentRef = useRef<HTMLDivElement>(null);

  // Build category map with "All Icons" as first option
  const categoryMap = useMemo(() => {
    if (showAllIcons) {
      // Use auto-generated categories for all icons
      const autoCategories = buildAutoCategories();
      const allIcons = getAllTablerIcons();
      return {
        all: {
          id: 'all',
          name: `All Icons (${allIcons.length})`,
          icons: allIcons,
        },
        ...autoCategories,
      };
    } else {
      // Use curated categories
      const allIcons = iconCategories.getAllIcons();
      return {
        all: {
          id: 'all',
          name: `Curated (${allIcons.length})`,
          icons: allIcons,
        },
        ...iconCategories.categories.reduce((acc, cat) => {
          acc[cat.id] = cat;
          return acc;
        }, {} as Record<string, any>),
      };
    }
  }, [showAllIcons]);

  // Prepare fuse.js search index
  const fuseInstance = useMemo(() => {
    let searchableItems;

    if (showAllIcons) {
      // For all icons, use icon names only (no metadata)
      const allIcons = getAllTablerIcons();
      searchableItems = allIcons.map(iconName => ({
        iconName,
        name: iconName.replace('Icon', '').replace(/([A-Z])/g, ' $1').trim(),
        category: autoCategorizeIcon(iconName),
        tags: [],
        aliases: [],
        description: '',
      }));
    } else {
      // For curated icons, use full metadata
      searchableItems = Object.entries(iconMetadata).map(([iconName, meta]) => ({
        iconName,
        name: meta.name,
        category: meta.category,
        tags: meta.tags,
        aliases: meta.aliases,
        description: meta.description,
      }));
    }

    return new Fuse(searchableItems, {
      keys: [
        { name: 'iconName', weight: 2.0 },
        { name: 'name', weight: 1.8 },
        { name: 'aliases', weight: 1.5 },
        { name: 'tags', weight: 1.2 },
        { name: 'description', weight: 0.8 },
      ],
      threshold: 0.4, // 0-1 range, lower is more strict
      includeScore: true,
      includeMatches: true,
      ignoreLocation: true,
      minMatchCharLength: 2,
    });
  }, [showAllIcons]);

  // Filter icons based on search and category
  const filteredIcons = useMemo((): IconSearchResult[] => {
    let icons = selectedCategory === 'all'
      ? categoryMap.all.icons
      : categoryMap[selectedCategory]?.icons || [];

    if (!searchQuery || searchQuery.trim().length < 2) {
      // No search query, return all icons in selected category
      return icons.map((iconName: string) => ({ iconName }));
    }

    // Use fuzzy search
    const results = fuseInstance.search(searchQuery.trim());

    // Filter by category if not "all"
    let filteredResults = results;
    if (selectedCategory !== 'all') {
      const categoryIcons = new Set(icons);
      filteredResults = results.filter(result => categoryIcons.has(result.item.iconName));
    }

    // Map to IconSearchResult with match information
    return filteredResults.map(result => {
      const matches = result.matches || [];
      let matchedOn = 'name';

      // Determine what field matched best
      if (matches.length > 0) {
        const topMatch = matches[0];
        if (topMatch.key === 'tags') matchedOn = 'tag';
        else if (topMatch.key === 'aliases') matchedOn = 'alias';
        else if (topMatch.key === 'description') matchedOn = 'description';
      }

      return {
        iconName: result.item.iconName,
        matchedOn,
        score: result.score,
      };
    });
  }, [searchQuery, selectedCategory, categoryMap, fuseInstance]);

  const handleCopyIconName = async (iconName: string) => {
    const importStatement = `import { ${iconName} } from '@clearcompany/clearco-ui/icons';`;
    await navigator.clipboard.writeText(importStatement);
    setCopiedIcon(iconName);
    setTimeout(() => setCopiedIcon(null), 2000);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  return (
    <div style={{
      padding: 'var(--mantine-spacing-lg)',
      background: 'var(--mantine-color-body)',
      borderRadius: 'var(--mantine-radius-md)',
      border: '1px solid var(--mantine-color-default-border)',
    }}>
      {/* Search and Filters */}
      <div style={{ marginBottom: 'var(--mantine-spacing-xl)' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto auto',
          gap: 'var(--mantine-spacing-md)',
          marginBottom: 'var(--mantine-spacing-md)',
        }}>
          {/* Search Input with Clear Button */}
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Search by name, tag, or meaning (e.g., 'email', 'arrow', 'success')..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: 'var(--mantine-spacing-sm) var(--mantine-spacing-md)',
                paddingRight: searchQuery ? 'calc(var(--mantine-spacing-md) + 24px)' : 'var(--mantine-spacing-md)',
                border: '1px solid var(--mantine-color-default-border)',
                borderRadius: 'var(--mantine-radius-sm)',
                fontSize: 'var(--mantine-font-size-md)',
                fontFamily: 'var(--mantine-font-family)',
              }}
            />
            {searchQuery && (
              <button
                onClick={handleClearSearch}
                style={{
                  position: 'absolute',
                  right: '8px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--mantine-color-gray-6)',
                  fontSize: '16px',
                }}
                title="Clear search"
                aria-label="Clear search"
              >
                <TablerIcons.IconX size={16} stroke={2} />
              </button>
            )}
          </div>

          {/* Show All Toggle */}
          <button
            onClick={() => {
              setShowAllIcons(!showAllIcons);
              setSelectedCategory('all');
            }}
            style={{
              padding: 'var(--mantine-spacing-sm) var(--mantine-spacing-md)',
              border: '1px solid var(--mantine-color-default-border)',
              borderRadius: 'var(--mantine-radius-sm)',
              fontSize: 'var(--mantine-font-size-md)',
              fontFamily: 'var(--mantine-font-family)',
              cursor: 'pointer',
              background: showAllIcons ? 'var(--mantine-color-blue-1)' : 'white',
              color: showAllIcons ? 'var(--mantine-color-blue-7)' : 'var(--mantine-color-gray-7)',
              fontWeight: showAllIcons ? 600 : 400,
              whiteSpace: 'nowrap',
            }}
            title={showAllIcons ? 'Showing all 4,900+ Tabler icons' : 'Showing 604 curated icons'}
          >
            {showAllIcons ? (
              <><TablerIcons.IconSearch size={16} stroke={2} style={{ marginRight: '0.5rem' }} /> All Icons</>
            ) : (
              <><TablerIcons.IconStar size={16} stroke={2} style={{ marginRight: '0.5rem' }} /> Curated</>
            )}
          </button>

          {/* Size Selector */}
          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(Number(e.target.value))}
            style={{
              padding: 'var(--mantine-spacing-sm) var(--mantine-spacing-md)',
              border: '1px solid var(--mantine-color-default-border)',
              borderRadius: 'var(--mantine-radius-sm)',
              fontSize: 'var(--mantine-font-size-md)',
              fontFamily: 'var(--mantine-font-family)',
              cursor: 'pointer',
            }}
          >
            {sizeOptions.map(size => (
              <option key={size} value={size}>{size}px</option>
            ))}
          </select>
        </div>

        {/* Category Tabs */}
        <div style={{
          display: 'flex',
          gap: 'var(--mantine-spacing-xs)',
          flexWrap: 'wrap',
        }}>
          {Object.entries(categoryMap).map(([key, category]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              style={{
                padding: 'var(--mantine-spacing-xs) var(--mantine-spacing-md)',
                background: selectedCategory === key ? 'var(--mantine-color-blue-6)' : 'var(--mantine-color-gray-0)',
                color: selectedCategory === key ? 'white' : 'var(--mantine-color-gray-9)',
                border: '1px solid var(--mantine-color-default-border)',
                borderRadius: 'var(--mantine-radius-sm)',
                fontSize: 'var(--mantine-font-size-sm)',
                fontFamily: 'var(--mantine-font-family)',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count with Search Info */}
      <div style={{
        marginBottom: 'var(--mantine-spacing-md)',
        color: 'var(--mantine-color-gray-7)',
        fontSize: 'var(--mantine-font-size-sm)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--mantine-spacing-xs)',
      }}>
        <span>
          {filteredIcons.length} icon{filteredIcons.length !== 1 ? 's' : ''} found
        </span>
        {searchQuery && searchQuery.trim().length >= 2 && (
          <span style={{
            background: 'var(--mantine-color-blue-0)',
            color: 'var(--mantine-color-blue-7)',
            padding: '2px 8px',
            borderRadius: 'var(--mantine-radius-sm)',
            fontSize: 'var(--mantine-font-size-xs)',
          }}>
            Fuzzy search: "{searchQuery}"
          </span>
        )}
      </div>

      {/* Icon Grid */}
      <div
        key={`icon-grid-${selectedCategory}-${showAllIcons}`}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: 'var(--mantine-spacing-md)',
          maxHeight: '600px',
          overflowY: 'auto',
          padding: 'var(--mantine-spacing-sm)',
        }}>
        {filteredIcons.map(({ iconName, matchedOn }) => {
          const IconComponent = TablerIcons[iconName as keyof typeof TablerIcons] as React.ComponentType<{ size: number; stroke: number }>;
          const meta = iconMetadata[iconName as keyof typeof iconMetadata];

          return (
            <div
              key={iconName}
              onClick={() => handleCopyIconName(iconName)}
              style={{
                padding: 'var(--mantine-spacing-md)',
                border: '1px solid var(--mantine-color-default-border)',
                borderRadius: 'var(--mantine-radius-sm)',
                background: copiedIcon === iconName ? 'var(--mantine-color-blue-0)' : 'var(--mantine-color-body)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'var(--mantine-spacing-xs)',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--mantine-color-blue-6)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--mantine-color-default-border)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              title={meta ? `${meta.description}\n\nClick to copy import` : `Click to copy: ${iconName}`}
            >
              {/* Icon */}
              {IconComponent && <IconComponent size={selectedSize} stroke={2} />}

              {/* Icon Name */}
              <div style={{
                fontSize: 'var(--mantine-font-size-xs)',
                color: 'var(--mantine-color-gray-7)',
                textAlign: 'center',
                wordBreak: 'break-word',
                fontFamily: 'var(--mantine-font-family-monospace)',
              }}>
                {iconName.replace('Icon', '')}
              </div>

              {/* Match Indicator (only shown during search) */}
              {searchQuery && matchedOn && matchedOn !== 'name' && (
                <div style={{
                  fontSize: '9px',
                  color: 'var(--mantine-color-blue-6)',
                  background: 'var(--mantine-color-blue-0)',
                  padding: '1px 4px',
                  borderRadius: 'var(--mantine-radius-xs)',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                }}>
                  {matchedOn}
                </div>
              )}

              {/* Copied Indicator */}
              {copiedIcon === iconName && (
                <div style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  background: 'var(--mantine-color-green-6)',
                  color: 'white',
                  padding: '2px 6px',
                  borderRadius: 'var(--mantine-radius-sm)',
                  fontSize: '10px',
                  fontWeight: 600,
                }}>
                  Copied!
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* No Results */}
      {filteredIcons.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: 'var(--mantine-spacing-xxl)',
          color: 'var(--mantine-color-gray-6)',
        }}>
          <div style={{ marginBottom: 'var(--mantine-spacing-md)', display: 'flex', justifyContent: 'center' }}>
            <TablerIcons.IconSearch size={64} stroke={1.5} color="var(--mantine-color-gray-4)" />
          </div>
          <div style={{ marginBottom: 'var(--mantine-spacing-sm)' }}>
            No icons found matching "{searchQuery}"
          </div>
          <div style={{ fontSize: 'var(--mantine-font-size-sm)', color: 'var(--mantine-color-gray-5)' }}>
            Try searching by name, tag, or meaning (e.g., "email", "arrow", "success")
          </div>
        </div>
      )}

      {/* Usage Instructions */}
      <div style={{
        marginTop: 'var(--mantine-spacing-xl)',
        padding: 'var(--mantine-spacing-md)',
        background: 'var(--mantine-color-gray-0)',
        borderRadius: 'var(--mantine-radius-sm)',
        fontSize: 'var(--mantine-font-size-sm)',
        color: 'var(--mantine-color-gray-7)',
      }}>
        <strong>Tips:</strong>
        <ul style={{ margin: 'var(--mantine-spacing-xs) 0 0 0', paddingLeft: 'var(--mantine-spacing-lg)' }}>
          <li>Click any icon to copy its import statement</li>
          <li>Search supports fuzzy matching and typo tolerance</li>
          <li>Search by meaning: "email" finds mail icons, "success" finds check icons</li>
          <li>Matched tags are shown as badges during search</li>
        </ul>
      </div>
    </div>
  );
}

// Hydration function for dynamic island loading
export function hydrateIconBrowser(container: HTMLElement, props?: IconBrowserProps) {
  const root = createRoot(container);
  root.render(<IconBrowser {...props} />);
}

// Default export for compatibility
export default hydrateIconBrowser;
