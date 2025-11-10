import React, { useState, useMemo } from 'react';

interface Token {
  name: string;
  value: string;
  category: string;
  type: string;
  description?: string;
}

const TOKENS: Token[] = [
  // Color - Blue
  { name: '--mantine-color-blue-0', value: '#e7f5ff', category: 'color', type: 'blue', description: 'Lightest blue' },
  { name: '--mantine-color-blue-1', value: '#d0ebff', category: 'color', type: 'blue', description: 'Very light blue' },
  { name: '--mantine-color-blue-2', value: '#a5d8ff', category: 'color', type: 'blue', description: 'Light blue' },
  { name: '--mantine-color-blue-3', value: '#74c0fc', category: 'color', type: 'blue', description: 'Light-medium blue' },
  { name: '--mantine-color-blue-4', value: '#4dabf7', category: 'color', type: 'blue', description: 'Medium blue' },
  { name: '--mantine-color-blue-5', value: '#339af0', category: 'color', type: 'blue', description: 'Medium-dark blue' },
  { name: '--mantine-color-blue-6', value: '#228be6', category: 'color', type: 'blue', description: 'Primary blue' },
  { name: '--mantine-color-blue-7', value: '#1c7ed6', category: 'color', type: 'blue', description: 'Dark blue' },
  { name: '--mantine-color-blue-8', value: '#1971c2', category: 'color', type: 'blue', description: 'Darker blue' },
  { name: '--mantine-color-blue-9', value: '#1864ab', category: 'color', type: 'blue', description: 'Darkest blue' },

  // Color - Gray
  { name: '--mantine-color-gray-0', value: '#f8f9fa', category: 'color', type: 'gray', description: 'Lightest gray' },
  { name: '--mantine-color-gray-1', value: '#f1f3f5', category: 'color', type: 'gray', description: 'Very light gray' },
  { name: '--mantine-color-gray-2', value: '#e9ecef', category: 'color', type: 'gray', description: 'Light gray' },
  { name: '--mantine-color-gray-3', value: '#dee2e6', category: 'color', type: 'gray', description: 'Light-medium gray' },
  { name: '--mantine-color-gray-4', value: '#ced4da', category: 'color', type: 'gray', description: 'Medium gray' },
  { name: '--mantine-color-gray-5', value: '#adb5bd', category: 'color', type: 'gray', description: 'Medium-dark gray' },
  { name: '--mantine-color-gray-6', value: '#868e96', category: 'color', type: 'gray', description: 'Dark gray' },
  { name: '--mantine-color-gray-7', value: '#495057', category: 'color', type: 'gray', description: 'Darker gray' },
  { name: '--mantine-color-gray-8', value: '#343a40', category: 'color', type: 'gray', description: 'Very dark gray' },
  { name: '--mantine-color-gray-9', value: '#212529', category: 'color', type: 'gray', description: 'Darkest gray' },

  // Color - Red
  { name: '--mantine-color-red-6', value: '#fa5252', category: 'color', type: 'red', description: 'Primary red' },
  { name: '--mantine-color-red-9', value: '#c92a2a', category: 'color', type: 'red', description: 'Darkest red' },

  // Color - Green
  { name: '--mantine-color-green-6', value: '#40c057', category: 'color', type: 'green', description: 'Primary green' },
  { name: '--mantine-color-green-9', value: '#2b8a3e', category: 'color', type: 'green', description: 'Darkest green' },

  // Color - Yellow
  { name: '--mantine-color-yellow-6', value: '#fab005', category: 'color', type: 'yellow', description: 'Primary yellow' },

  // Color - Orange
  { name: '--mantine-color-orange-6', value: '#fd7e14', category: 'color', type: 'orange', description: 'Primary orange' },

  // Color - Semantic
  { name: '--mantine-color-primary', value: '#228be6', category: 'color', type: 'semantic', description: 'Primary brand color' },
  { name: '--mantine-color-text-default', value: '#212529', category: 'color', type: 'semantic', description: 'Default text color' },
  { name: '--mantine-color-text-secondary', value: '#868e96', category: 'color', type: 'semantic', description: 'Secondary/muted text' },
  { name: '--mantine-color-text-disabled', value: '#adb5bd', category: 'color', type: 'semantic', description: 'Disabled text color' },
  { name: '--mantine-color-background-default', value: '#ffffff', category: 'color', type: 'semantic', description: 'Default background' },
  { name: '--mantine-color-background-alt', value: '#f8f9fa', category: 'color', type: 'semantic', description: 'Alternative background' },
  { name: '--mantine-color-border-default', value: '#dee2e6', category: 'color', type: 'semantic', description: 'Default border color' },
  { name: '--mantine-color-success', value: '#40c057', category: 'color', type: 'semantic', description: 'Success state' },
  { name: '--mantine-color-error', value: '#fa5252', category: 'color', type: 'semantic', description: 'Error state' },
  { name: '--mantine-color-warning', value: '#fab005', category: 'color', type: 'semantic', description: 'Warning state' },
  { name: '--mantine-color-info', value: '#228be6', category: 'color', type: 'semantic', description: 'Info state' },

  // Spacing
  { name: '--mantine-spacing-xs', value: '0.625rem', category: 'spacing', type: 'spacing', description: 'Extra small spacing (10px)' },
  { name: '--mantine-spacing-sm', value: '0.75rem', category: 'spacing', type: 'spacing', description: 'Small spacing (12px)' },
  { name: '--mantine-spacing-md', value: '1rem', category: 'spacing', type: 'spacing', description: 'Medium spacing (16px)' },
  { name: '--mantine-spacing-lg', value: '1.25rem', category: 'spacing', type: 'spacing', description: 'Large spacing (20px)' },
  { name: '--mantine-spacing-xl', value: '2rem', category: 'spacing', type: 'spacing', description: 'Extra large spacing (32px)' },
  { name: '--mantine-spacing-2xl', value: '3rem', category: 'spacing', type: 'spacing', description: '2X extra large (48px)' },

  // Typography - Font Family
  { name: '--mantine-typography-fontFamily-body', value: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto...', category: 'typography', type: 'fontFamily', description: 'Body font stack' },
  { name: '--mantine-typography-fontFamily-heading', value: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto...', category: 'typography', type: 'fontFamily', description: 'Heading font stack' },
  { name: '--mantine-typography-fontFamily-monospace', value: 'ui-monospace, SFMono-Regular, "SF Mono"...', category: 'typography', type: 'fontFamily', description: 'Monospace font' },

  // Typography - Font Size
  { name: '--mantine-typography-fontSize-xs', value: '0.75rem', category: 'typography', type: 'fontSize', description: '12px' },
  { name: '--mantine-typography-fontSize-sm', value: '0.875rem', category: 'typography', type: 'fontSize', description: '14px' },
  { name: '--mantine-typography-fontSize-md', value: '1rem', category: 'typography', type: 'fontSize', description: '16px' },
  { name: '--mantine-typography-fontSize-lg', value: '1.125rem', category: 'typography', type: 'fontSize', description: '18px' },
  { name: '--mantine-typography-fontSize-xl', value: '1.25rem', category: 'typography', type: 'fontSize', description: '20px' },
  { name: '--mantine-typography-fontSize-2xl', value: '1.5rem', category: 'typography', type: 'fontSize', description: '24px' },
  { name: '--mantine-typography-fontSize-3xl', value: '1.875rem', category: 'typography', type: 'fontSize', description: '30px' },
  { name: '--mantine-typography-fontSize-4xl', value: '2.25rem', category: 'typography', type: 'fontSize', description: '36px' },

  // Typography - Font Weight
  { name: '--mantine-typography-fontWeight-normal', value: '400', category: 'typography', type: 'fontWeight', description: 'Normal weight' },
  { name: '--mantine-typography-fontWeight-medium', value: '500', category: 'typography', type: 'fontWeight', description: 'Medium weight' },
  { name: '--mantine-typography-fontWeight-semibold', value: '600', category: 'typography', type: 'fontWeight', description: 'Semi-bold weight' },
  { name: '--mantine-typography-fontWeight-bold', value: '700', category: 'typography', type: 'fontWeight', description: 'Bold weight' },

  // Typography - Line Height
  { name: '--mantine-typography-lineHeight-tight', value: '1.25', category: 'typography', type: 'lineHeight', description: 'Tight spacing' },
  { name: '--mantine-typography-lineHeight-normal', value: '1.5', category: 'typography', type: 'lineHeight', description: 'Normal spacing' },
  { name: '--mantine-typography-lineHeight-relaxed', value: '1.75', category: 'typography', type: 'lineHeight', description: 'Relaxed spacing' },

  // Radius
  { name: '--mantine-radius-xs', value: '0.125rem', category: 'radius', type: 'radius', description: '2px' },
  { name: '--mantine-radius-sm', value: '0.25rem', category: 'radius', type: 'radius', description: '4px' },
  { name: '--mantine-radius-md', value: '0.5rem', category: 'radius', type: 'radius', description: '8px' },
  { name: '--mantine-radius-lg', value: '1rem', category: 'radius', type: 'radius', description: '16px' },
  { name: '--mantine-radius-xl', value: '2rem', category: 'radius', type: 'radius', description: '32px' },
  { name: '--mantine-radius-full', value: '9999px', category: 'radius', type: 'radius', description: 'Full/pill radius' },

  // Shadow
  { name: '--mantine-shadow-xs', value: '0px 1px 3px 0px #00000008', category: 'shadow', type: 'shadow', description: 'Extra small shadow' },
  { name: '--mantine-shadow-sm', value: '0px 1px 3px 0px #0000001A', category: 'shadow', type: 'shadow', description: 'Small shadow' },
  { name: '--mantine-shadow-md', value: '0px 4px 12px 0px #0000001A', category: 'shadow', type: 'shadow', description: 'Medium shadow' },
  { name: '--mantine-shadow-lg', value: '0px 10px 25px 0px #00000026', category: 'shadow', type: 'shadow', description: 'Large shadow' },
  { name: '--mantine-shadow-xl', value: '0px 20px 40px 0px #00000033', category: 'shadow', type: 'shadow', description: 'Extra large shadow' },

  // Z-Index
  { name: '--mantine-zIndex-app', value: '100', category: 'zIndex', type: 'zIndex', description: 'Application layer' },
  { name: '--mantine-zIndex-modal', value: '200', category: 'zIndex', type: 'zIndex', description: 'Modal layer' },
  { name: '--mantine-zIndex-popover', value: '300', category: 'zIndex', type: 'zIndex', description: 'Popover layer' },
  { name: '--mantine-zIndex-overlay', value: '400', category: 'zIndex', type: 'zIndex', description: 'Overlay layer' },
  { name: '--mantine-zIndex-max', value: '9999', category: 'zIndex', type: 'zIndex', description: 'Maximum z-index' },
];

const TokenExplorer: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const categories = ['all', 'color', 'typography', 'spacing', 'radius', 'shadow', 'zIndex'];

  const filteredTokens = useMemo(() => {
    return TOKENS.filter(token => {
      const matchesSearch = token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          token.value.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (token.description?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
      const matchesCategory = selectedCategory === 'all' || token.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(text);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  const renderTokenPreview = (token: Token) => {
    if (token.category === 'color') {
      return (
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '6px',
            background: token.value,
            border: '1px solid var(--mantine-color-gray-3)',
            flexShrink: 0,
          }}
          title={token.value}
        />
      );
    }

    if (token.category === 'spacing') {
      return (
        <div
          style={{
            width: token.value,
            height: '40px',
            background: 'var(--mantine-color-blue-1)',
            border: '1px solid var(--mantine-color-blue-3)',
            borderRadius: '4px',
            flexShrink: 0,
          }}
          title={token.value}
        />
      );
    }

    if (token.category === 'radius') {
      return (
        <div
          style={{
            width: '40px',
            height: '40px',
            background: 'var(--mantine-color-gray-1)',
            border: '2px solid var(--mantine-color-gray-4)',
            borderRadius: token.value,
            flexShrink: 0,
          }}
          title={token.value}
        />
      );
    }

    if (token.category === 'shadow') {
      return (
        <div
          style={{
            width: '40px',
            height: '40px',
            background: 'white',
            borderRadius: '6px',
            boxShadow: token.value,
            flexShrink: 0,
          }}
          title={token.value}
        />
      );
    }

    if (token.type === 'fontSize') {
      return (
        <div
          style={{
            fontSize: token.value,
            fontWeight: 600,
            color: 'var(--mantine-color-gray-8)',
            whiteSpace: 'nowrap',
          }}
          title={token.value}
        >
          Aa
        </div>
      );
    }

    return null;
  };

  return (
    <div style={{ fontFamily: 'var(--mantine-font-family)' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{
          fontSize: '1.875rem',
          fontWeight: 700,
          marginBottom: '0.5rem',
          color: 'var(--mantine-color-gray-9)'
        }}>
          Token Explorer
        </h2>
        <p style={{
          fontSize: '1rem',
          color: 'var(--mantine-color-gray-7)',
          margin: 0
        }}>
          Search and explore all {TOKENS.length} design tokens. Click to copy.
        </p>
      </div>

      {/* Search and Filters */}
      <div style={{ marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Search tokens by name, value, or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            fontSize: '0.875rem',
            border: '1px solid var(--mantine-color-gray-3)',
            borderRadius: '8px',
            marginBottom: '1rem',
            outline: 'none',
            fontFamily: 'inherit',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--mantine-color-primary)';
            e.target.style.boxShadow = '0 0 0 3px rgba(34, 139, 230, 0.1)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'var(--mantine-color-gray-3)';
            e.target.style.boxShadow = 'none';
          }}
        />

        {/* Category Filters */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{
                padding: '0.5rem 1rem',
                fontSize: '0.875rem',
                fontWeight: 500,
                border: '1px solid var(--mantine-color-gray-3)',
                borderRadius: '6px',
                background: selectedCategory === category
                  ? 'var(--mantine-color-primary)'
                  : 'white',
                color: selectedCategory === category
                  ? 'white'
                  : 'var(--mantine-color-gray-7)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontFamily: 'inherit',
                textTransform: 'capitalize',
              }}
              onMouseEnter={(e) => {
                if (selectedCategory !== category) {
                  e.currentTarget.style.background = 'var(--mantine-color-gray-0)';
                  e.currentTarget.style.borderColor = 'var(--mantine-color-gray-4)';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== category) {
                  e.currentTarget.style.background = 'white';
                  e.currentTarget.style.borderColor = 'var(--mantine-color-gray-3)';
                }
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div style={{
        marginBottom: '1rem',
        fontSize: '0.875rem',
        color: 'var(--mantine-color-gray-6)',
        fontWeight: 500,
      }}>
        {filteredTokens.length} {filteredTokens.length === 1 ? 'token' : 'tokens'}
      </div>

      {/* Token List */}
      <div style={{
        display: 'grid',
        gap: '0.75rem',
      }}>
        {filteredTokens.map(token => (
          <div
            key={token.name}
            onClick={() => copyToClipboard(token.name)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem',
              background: 'white',
              border: '1px solid var(--mantine-color-gray-3)',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--mantine-color-primary)';
              e.currentTarget.style.boxShadow = 'var(--mantine-shadow-sm)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--mantine-color-gray-3)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Preview */}
            <div style={{ width: '60px', display: 'flex', justifyContent: 'center' }}>
              {renderTokenPreview(token)}
            </div>

            {/* Token Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontFamily: 'var(--mantine-font-family-monospace)',
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: 'var(--mantine-color-gray-9)',
                marginBottom: '0.25rem',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}>
                {token.name}
              </div>
              {token.description && (
                <div style={{
                  fontSize: '0.75rem',
                  color: 'var(--mantine-color-gray-6)',
                  marginBottom: '0.25rem',
                }}>
                  {token.description}
                </div>
              )}
              <div style={{
                fontFamily: 'var(--mantine-font-family-monospace)',
                fontSize: '0.75rem',
                color: 'var(--mantine-color-gray-5)',
              }}>
                {token.value}
              </div>
            </div>

            {/* Copy Indicator */}
            <div style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              color: copiedToken === token.name
                ? 'var(--mantine-color-success)'
                : 'var(--mantine-color-gray-5)',
              minWidth: '60px',
              textAlign: 'right',
            }}>
              {copiedToken === token.name ? 'Copied!' : 'Click to copy'}
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredTokens.length === 0 && (
        <div style={{
          padding: '3rem 1rem',
          textAlign: 'center',
          color: 'var(--mantine-color-gray-6)',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
          <div style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>
            No tokens found
          </div>
          <div style={{ fontSize: '0.875rem' }}>
            Try adjusting your search or filter criteria
          </div>
        </div>
      )}
    </div>
  );
};

export default TokenExplorer;
