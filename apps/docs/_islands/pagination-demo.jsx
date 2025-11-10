import React from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * PaginationDemo - Placeholder demo for Pagination component
 * The Pagination component is not yet available in @clearcompany/clearco-ui
 */
export function PaginationDemo(props) {
  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview" style={{
          padding: '2rem',
          background: '#f8f9fa',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <div style={{
            padding: '2rem',
            background: 'white',
            borderRadius: '4px',
            border: '2px dashed #dee2e6'
          }}>
            <h4 style={{ marginTop: 0, color: '#495057' }}>Pagination Component</h4>
            <p style={{ color: '#6c757d', marginBottom: 0 }}>
              This component is not yet available in the ClearCo UI library.
              <br />
              <small>Check back soon for interactive demos!</small>
            </p>
          </div>
        </div>
        <div className="demo-props">
          <details>
            <summary style={{ cursor: 'pointer', fontWeight: 600, marginBottom: '0.5rem' }}>
              Props
            </summary>
            <pre
              className="demo-code"
              style={{
                background: '#f5f5f5',
                padding: '1rem',
                borderRadius: '4px',
                overflowX: 'auto',
                fontSize: '0.875rem'
              }}
            >
              {JSON.stringify(props, null, 2)}
            </pre>
          </details>
        </div>
      </div>
    </ThemeProvider>
  );
}

/**
 * Hydrate function - Called by the componentDemo shortcode
 */
export function hydratePagination(element, props) {
  const root = createRoot(element);
  root.render(<PaginationDemo {...props} />);
}

export default hydratePagination;
