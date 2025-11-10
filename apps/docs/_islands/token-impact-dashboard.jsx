import React, { useState, useMemo } from 'react';
import { createRoot } from 'react-dom/client';

/**
 * Token Impact Dashboard
 * Visualizes design token usage across the codebase
 */
function TokenImpactDashboard({ usageData }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('usage'); // 'usage', 'name', 'files'

  if (!usageData) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#868e96' }}>
        <p>No usage data available. Run <code style={{ background: '#f1f3f5', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>npm run tokens:analyze</code> to generate usage statistics.</p>
      </div>
    );
  }

  const { summary, topTokens, unusedTokens, usageByCategory, usageByToken } = usageData;

  // Filter tokens based on category and search
  const filteredTokens = useMemo(() => {
    let tokens = Object.values(usageByToken);

    // Filter by category
    if (selectedCategory !== 'all') {
      tokens = tokens.filter(t => t.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      tokens = tokens.filter(t =>
        t.variable.toLowerCase().includes(search) ||
        t.tokenPath.toLowerCase().includes(search)
      );
    }

    // Sort
    if (sortBy === 'usage') {
      tokens.sort((a, b) => b.totalCount - a.totalCount);
    } else if (sortBy === 'name') {
      tokens.sort((a, b) => a.variable.localeCompare(b.variable));
    } else if (sortBy === 'files') {
      tokens.sort((a, b) => b.files.length - a.files.length);
    }

    return tokens;
  }, [usageByToken, selectedCategory, searchTerm, sortBy]);

  // Get categories with counts
  const categories = useMemo(() => {
    return [
      { id: 'all', label: 'All Tokens', count: summary.tokensUsed },
      ...Object.values(usageByCategory)
        .sort((a, b) => b.usageCount - a.usageCount)
        .map(cat => ({
          id: cat.category,
          label: cat.category.charAt(0).toUpperCase() + cat.category.slice(1),
          count: cat.tokenCount
        }))
    ];
  }, [usageByCategory, summary]);

  return (
    <div style={{ fontFamily: 'var(--mantine-font-family, -apple-system, sans-serif)' }}>
      {/* Summary Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ padding: '1.5rem', background: 'linear-gradient(135deg, #228be6 0%, #1c7ed6 100%)', borderRadius: '8px', color: 'white' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>{summary.tokensUsed}</div>
          <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Tokens Used</div>
          <div style={{ fontSize: '0.75rem', opacity: 0.8, marginTop: '0.25rem' }}>{summary.usagePercentage}% of total</div>
        </div>
        <div style={{ padding: '1.5rem', background: 'linear-gradient(135deg, #40c057 0%, #37b24d 100%)', borderRadius: '8px', color: 'white' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>{summary.totalUsages}</div>
          <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Total Usages</div>
          <div style={{ fontSize: '0.75rem', opacity: 0.8, marginTop: '0.25rem' }}>~{summary.averageUsagesPerToken} per token</div>
        </div>
        <div style={{ padding: '1.5rem', background: 'linear-gradient(135deg, #fd7e14 0%, #f76707 100%)', borderRadius: '8px', color: 'white' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>{summary.filesWithTokens}</div>
          <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Files Affected</div>
          <div style={{ fontSize: '0.75rem', opacity: 0.8, marginTop: '0.25rem' }}>of {summary.filesScanned} scanned</div>
        </div>
        {summary.tokensUnused > 0 && (
          <div style={{ padding: '1.5rem', background: 'linear-gradient(135deg, #fa5252 0%, #f03e3e 100%)', borderRadius: '8px', color: 'white' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>{summary.tokensUnused}</div>
            <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Unused Tokens</div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8, marginTop: '0.25rem' }}>Potential cleanup</div>
          </div>
        )}
      </div>

      {/* Category Filter & Search */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', flex: 1 }}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                border: selectedCategory === cat.id ? '2px solid #228be6' : '1px solid #dee2e6',
                background: selectedCategory === cat.id ? '#e7f5ff' : 'white',
                color: selectedCategory === cat.id ? '#228be6' : '#495057',
                fontWeight: selectedCategory === cat.id ? 600 : 400,
                fontSize: '0.875rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search tokens..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            border: '1px solid #dee2e6',
            fontSize: '0.875rem',
            minWidth: '200px'
          }}
        />

        {/* Sort Dropdown */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            border: '1px solid #dee2e6',
            fontSize: '0.875rem',
            cursor: 'pointer'
          }}
        >
          <option value="usage">Sort by Usage</option>
          <option value="name">Sort by Name</option>
          <option value="files">Sort by Files</option>
        </select>
      </div>

      {/* Token List */}
      <div style={{ background: 'white', borderRadius: '8px', border: '1px solid #dee2e6', overflow: 'hidden' }}>
        {filteredTokens.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#868e96' }}>
            No tokens found matching your filters.
          </div>
        ) : (
          <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
            {filteredTokens.map((token, index) => (
              <details
                key={token.variable}
                style={{
                  borderBottom: index < filteredTokens.length - 1 ? '1px solid #f1f3f5' : 'none',
                }}
              >
                <summary
                  style={{
                    padding: '1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'white',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f8f9fa'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--mantine-font-family-monospace)', fontWeight: 600, fontSize: '0.875rem', color: '#228be6', marginBottom: '0.25rem' }}>
                      {token.variable}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#868e96' }}>
                      {token.tokenPath}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#228be6' }}>{token.totalCount}</div>
                      <div style={{ fontSize: '0.75rem', color: '#868e96' }}>usages</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#40c057' }}>{token.files.length}</div>
                      <div style={{ fontSize: '0.75rem', color: '#868e96' }}>files</div>
                    </div>
                    <div style={{
                      padding: '0.25rem 0.75rem',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      background: getCategoryColor(token.category).bg,
                      color: getCategoryColor(token.category).text
                    }}>
                      {token.category}
                    </div>
                  </div>
                </summary>

                {/* File Details */}
                <div style={{ padding: '1rem', background: '#f8f9fa' }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem', color: '#495057' }}>
                    Used in {token.files.length} {token.files.length === 1 ? 'file' : 'files'}:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {token.files.map(file => (
                      <div
                        key={file.file}
                        style={{
                          padding: '0.75rem',
                          background: 'white',
                          borderRadius: '6px',
                          border: '1px solid #e9ecef',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <div style={{ fontFamily: 'var(--mantine-font-family-monospace)', fontSize: '0.75rem', color: '#495057', flex: 1 }}>
                          {file.file}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#868e96', marginLeft: '1rem' }}>
                          {file.count} {file.count === 1 ? 'usage' : 'usages'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </details>
            ))}
          </div>
        )}
      </div>

      {/* Unused Tokens Section */}
      {unusedTokens && unusedTokens.length > 0 && selectedCategory === 'all' && !searchTerm && (
        <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#fff5f5', border: '1px solid #ffc9c9', borderRadius: '8px' }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.125rem', color: '#fa5252' }}>
            ⚠️ Unused Tokens ({unusedTokens.length})
          </h3>
          <p style={{ margin: '0 0 1rem 0', fontSize: '0.875rem', color: '#868e96' }}>
            These tokens are defined but not currently used in the codebase. Consider removing them or documenting why they're reserved.
          </p>
          <details>
            <summary style={{ cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem', color: '#495057' }}>
              View unused tokens
            </summary>
            <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '0.5rem' }}>
              {unusedTokens.map(token => (
                <div key={token.variable} style={{ fontFamily: 'var(--mantine-font-family-monospace)', fontSize: '0.75rem', color: '#868e96', padding: '0.5rem', background: 'white', borderRadius: '4px' }}>
                  {token.variable}
                </div>
              ))}
            </div>
          </details>
        </div>
      )}
    </div>
  );
}

// Helper function for category colors
function getCategoryColor(category) {
  const colors = {
    color: { bg: '#e7f5ff', text: '#228be6' },
    typography: { bg: '#ebfbee', text: '#40c057' },
    spacing: { bg: '#fff9db', text: '#fab005' },
    radius: { bg: '#ffe8cc', text: '#fd7e14' },
    shadow: { bg: '#f3f0ff', text: '#7950f2' },
    breakpoint: { bg: '#fff5f5', text: '#fa5252' },
    zIndex: { bg: '#e7f5ff', text: '#228be6' },
    legacy: { bg: '#f1f3f5', text: '#868e96' }
  };
  return colors[category] || { bg: '#f8f9fa', text: '#495057' };
}

// Hydration function for island loading
export function hydrateTokenImpactDashboard(container, props) {
  const root = createRoot(container);
  root.render(<TokenImpactDashboard {...props} />);
}

export default hydrateTokenImpactDashboard;
