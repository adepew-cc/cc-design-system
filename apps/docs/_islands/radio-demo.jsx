import React from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * RadioDemo - Placeholder for Radio component (not yet available in ClearCo UI)
 *
 * @param {Object} props - Props for the radio (currently unused)
 */
function RadioDemo(props) {
  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <div style={{
            padding: '2rem',
            textAlign: 'center',
            backgroundColor: '#f5f5f5',
            borderRadius: '8px',
            border: '2px dashed #ccc'
          }}>
            <h3 style={{ marginTop: 0, color: '#666' }}>Radio Component</h3>
            <p style={{ color: '#999', marginBottom: 0 }}>
              This component is not yet available in the ClearCo UI library.
              <br />
              Check back soon for interactive radio demos!
            </p>
          </div>
        </div>
        <div className="demo-props">
          <details>
            <summary style={{ cursor: 'pointer', fontWeight: 600, marginBottom: '0.5rem' }}>
              Expected Props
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
              {JSON.stringify({
                label: 'Radio group label',
                description: 'Helper text',
                size: 'xs | sm | md | lg | xl',
                color: 'blue | green | red | yellow | gray',
                data: '[{value, label, description}]',
                defaultValue: 'string',
                disabled: 'boolean',
                error: 'string',
                orientation: 'vertical | horizontal'
              }, null, 2)}
            </pre>
          </details>
        </div>
      </div>
    </ThemeProvider>
  );
}

/**
 * Hydrate function - Called by the componentDemo shortcode
 * @param {HTMLElement} element - DOM element to hydrate
 * @param {Object} props - Component props
 */
export function hydrateRadio(element, props) {
  const root = createRoot(element);
  root.render(<RadioDemo {...props} />);
}

// Default export for convenience
export default hydrateRadio;
