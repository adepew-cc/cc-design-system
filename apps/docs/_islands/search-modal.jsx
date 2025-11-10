import { useState, useEffect, useRef, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import Fuse from 'fuse.js';
import { Icon } from './components/Icon';

/**
 * SearchModal Island Component
 * Full-featured search modal with fuse.js integration
 */
function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [searchIndex, setSearchIndex] = useState(null);
  const [results, setResults] = useState([]);
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);

  // Available sections for filtering
  const sections = [
    'Brand Guidelines',
    'Design System',
    'Documentation',
    'Resources',
    'Media & Sales',
    'Insights',
    'Roadmap',
    'General'
  ];

  // Load search index when modal opens
  useEffect(() => {
    if (isOpen && !searchIndex) {
      setIsLoading(true);
      fetch('/search-index.json')
        .then(res => res.json())
        .then(data => {
          // Configure Fuse.js
          const fuse = new Fuse(data, {
            keys: [
              { name: 'title', weight: 3 },
              { name: 'description', weight: 2 },
              { name: 'headings', weight: 2 },
              { name: 'content', weight: 1 },
              { name: 'keywords', weight: 1.5 }
            ],
            threshold: 0.4,
            includeScore: true,
            minMatchCharLength: 2,
            ignoreLocation: true
          });
          setSearchIndex(fuse);
          setIsLoading(false);
        })
        .catch(err => {
          console.error('Failed to load search index:', err);
          setIsLoading(false);
        });
    }
  }, [isOpen, searchIndex]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Perform search
  useEffect(() => {
    if (!searchIndex || !query.trim()) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }

    let searchResults = searchIndex.search(query);

    // Filter by section if selected
    if (selectedSection) {
      searchResults = searchResults.filter(
        result => result.item.section === selectedSection
      );
    }

    // Limit to 10 results
    setResults(searchResults.slice(0, 10));
    setSelectedIndex(0);
  }, [query, selectedSection, searchIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev =>
            Math.min(prev + 1, results.length - 1)
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (results[selectedIndex]) {
            window.location.href = results[selectedIndex].item.url;
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex, onClose]);

  // Scroll selected item into view
  useEffect(() => {
    if (resultsRef.current) {
      const selectedElement = resultsRef.current.children[selectedIndex];
      selectedElement?.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth'
      });
    }
  }, [selectedIndex]);

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setSelectedSection('');
      setResults([]);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="search-modal-overlay"
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        zIndex: 10000,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '10vh',
        overflowY: 'auto'
      }}
    >
      <div
        className="search-modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--mantine-color-body)',
          borderRadius: 'var(--mantine-radius-md)',
          boxShadow: 'var(--mantine-shadow-xl)',
          width: '90%',
          maxWidth: '640px',
          maxHeight: '80vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {/* Search Input */}
        <div style={{
          padding: 'var(--mantine-spacing-md)',
          borderBottom: '1px solid var(--mantine-color-default-border)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--mantine-spacing-sm)'
          }}>
            <Icon name="Search" size={20} stroke={2} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search documentation..."
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontSize: 'var(--mantine-font-size-lg)',
                backgroundColor: 'transparent',
                color: 'var(--mantine-color-text)'
              }}
            />
            <button
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 'var(--mantine-spacing-xs)',
                display: 'flex',
                alignItems: 'center',
                color: 'var(--mantine-color-gray-6)'
              }}
              aria-label="Close search"
            >
              <Icon name="X" size={20} stroke={2} />
            </button>
          </div>
        </div>

        {/* Section Filters */}
        {query && (
          <div style={{
            padding: 'var(--mantine-spacing-sm) var(--mantine-spacing-md)',
            borderBottom: '1px solid var(--mantine-color-default-border)',
            display: 'flex',
            gap: 'var(--mantine-spacing-xs)',
            flexWrap: 'wrap',
            overflowX: 'auto'
          }}>
            <button
              onClick={() => setSelectedSection('')}
              style={{
                padding: '4px 12px',
                border: '1px solid var(--mantine-color-default-border)',
                borderRadius: 'var(--mantine-radius-sm)',
                fontSize: 'var(--mantine-font-size-sm)',
                backgroundColor: !selectedSection ? 'var(--mantine-color-blue-light)' : 'transparent',
                color: !selectedSection ? 'var(--mantine-color-blue-filled)' : 'var(--mantine-color-text)',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              All
            </button>
            {sections.map(section => (
              <button
                key={section}
                onClick={() => setSelectedSection(section)}
                style={{
                  padding: '4px 12px',
                  border: '1px solid var(--mantine-color-default-border)',
                  borderRadius: 'var(--mantine-radius-sm)',
                  fontSize: 'var(--mantine-font-size-sm)',
                  backgroundColor: selectedSection === section ? 'var(--mantine-color-blue-light)' : 'transparent',
                  color: selectedSection === section ? 'var(--mantine-color-blue-filled)' : 'var(--mantine-color-text)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {section}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        <div
          ref={resultsRef}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: 'var(--mantine-spacing-sm)'
          }}
        >
          {isLoading && (
            <div style={{
              padding: 'var(--mantine-spacing-xl)',
              textAlign: 'center',
              color: 'var(--mantine-color-gray-6)'
            }}>
              Loading search index...
            </div>
          )}

          {!isLoading && !query && (
            <div style={{
              padding: 'var(--mantine-spacing-xl)',
              textAlign: 'center',
              color: 'var(--mantine-color-gray-6)'
            }}>
              <Icon
                name="Search"
                size={48}
                stroke={1.5}
                style={{
                  display: 'block',
                  margin: '0 auto var(--mantine-spacing-md)',
                  color: 'var(--mantine-color-gray-4)'
                }}
              />
              <p>Start typing to search documentation...</p>
              <p style={{ fontSize: 'var(--mantine-font-size-sm)', marginTop: 'var(--mantine-spacing-xs)' }}>
                Use <kbd style={{
                  padding: '2px 6px',
                  border: '1px solid var(--mantine-color-gray-4)',
                  borderRadius: '3px',
                  fontFamily: 'monospace',
                  fontSize: '0.9em'
                }}>↑</kbd> <kbd style={{
                  padding: '2px 6px',
                  border: '1px solid var(--mantine-color-gray-4)',
                  borderRadius: '3px',
                  fontFamily: 'monospace',
                  fontSize: '0.9em'
                }}>↓</kbd> to navigate, <kbd style={{
                  padding: '2px 6px',
                  border: '1px solid var(--mantine-color-gray-4)',
                  borderRadius: '3px',
                  fontFamily: 'monospace',
                  fontSize: '0.9em'
                }}>Enter</kbd> to select
              </p>
            </div>
          )}

          {!isLoading && query && results.length === 0 && (
            <div style={{
              padding: 'var(--mantine-spacing-xl)',
              textAlign: 'center',
              color: 'var(--mantine-color-gray-6)'
            }}>
              <Icon
                name="FileSearch"
                size={48}
                stroke={1.5}
                style={{
                  display: 'block',
                  margin: '0 auto var(--mantine-spacing-md)',
                  color: 'var(--mantine-color-gray-4)'
                }}
              />
              <p>No results found for "{query}"</p>
              {selectedSection && (
                <p style={{ fontSize: 'var(--mantine-font-size-sm)', marginTop: 'var(--mantine-spacing-xs)' }}>
                  Try removing the section filter
                </p>
              )}
            </div>
          )}

          {results.map((result, index) => (
            <a
              key={result.item.url}
              href={result.item.url}
              style={{
                display: 'block',
                padding: 'var(--mantine-spacing-md)',
                marginBottom: 'var(--mantine-spacing-xs)',
                borderRadius: 'var(--mantine-radius-sm)',
                backgroundColor: index === selectedIndex ? 'var(--mantine-color-gray-0)' : 'transparent',
                border: `1px solid ${index === selectedIndex ? 'var(--mantine-color-blue-6)' : 'var(--mantine-color-default-border)'}`,
                textDecoration: 'none',
                color: 'inherit',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={() => setSelectedIndex(index)}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: 'var(--mantine-spacing-xs)'
              }}>
                <h3 style={{
                  margin: 0,
                  fontSize: 'var(--mantine-font-size-md)',
                  fontWeight: 600,
                  color: 'var(--mantine-color-blue-6)'
                }}>
                  {result.item.title}
                </h3>
                <span style={{
                  fontSize: 'var(--mantine-font-size-xs)',
                  color: 'var(--mantine-color-gray-6)',
                  backgroundColor: 'var(--mantine-color-gray-1)',
                  padding: '2px 8px',
                  borderRadius: 'var(--mantine-radius-sm)',
                  whiteSpace: 'nowrap',
                  marginLeft: 'var(--mantine-spacing-sm)'
                }}>
                  {result.item.section}
                </span>
              </div>
              {result.item.description && (
                <p style={{
                  margin: 0,
                  fontSize: 'var(--mantine-font-size-sm)',
                  color: 'var(--mantine-color-gray-7)',
                  lineHeight: 1.5
                }}>
                  {result.item.description}
                </p>
              )}
              {result.item.excerpt && !result.item.description && (
                <p style={{
                  margin: 0,
                  fontSize: 'var(--mantine-font-size-sm)',
                  color: 'var(--mantine-color-gray-6)',
                  lineHeight: 1.5
                }}>
                  {result.item.excerpt}
                </p>
              )}
            </a>
          ))}
        </div>

        {/* Footer with keyboard shortcuts hint */}
        {query && results.length > 0 && (
          <div style={{
            padding: 'var(--mantine-spacing-sm) var(--mantine-spacing-md)',
            borderTop: '1px solid var(--mantine-color-default-border)',
            fontSize: 'var(--mantine-font-size-xs)',
            color: 'var(--mantine-color-gray-6)',
            display: 'flex',
            gap: 'var(--mantine-spacing-md)'
          }}>
            <span><kbd style={{
              padding: '2px 4px',
              border: '1px solid var(--mantine-color-gray-4)',
              borderRadius: '3px',
              fontFamily: 'monospace'
            }}>↑↓</kbd> Navigate</span>
            <span><kbd style={{
              padding: '2px 4px',
              border: '1px solid var(--mantine-color-gray-4)',
              borderRadius: '3px',
              fontFamily: 'monospace'
            }}>Enter</kbd> Select</span>
            <span><kbd style={{
              padding: '2px 4px',
              border: '1px solid var(--mantine-color-gray-4)',
              borderRadius: '3px',
              fontFamily: 'monospace'
            }}>Esc</kbd> Close</span>
          </div>
        )}
      </div>
    </div>
  );
}

// Export the component itself for use in other React components
export { SearchModal };

// Hydration function for island loading
export function hydrateSearchModal(container, props) {
  const root = createRoot(container);
  root.render(<SearchModal {...props} />);
}

// Default export
export default hydrateSearchModal;
