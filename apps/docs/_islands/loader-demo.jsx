import React from 'react';
import { createRoot } from 'react-dom/client';
import { Loader, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * LoaderDemo - Interactive loader component demo using ClearCo UI
 *
 * @param {Object} props - Props for the loader
 * @param {string} props.size - Loader size (xs, sm, md, lg, xl)
 * @param {string} props.color - Loader color
 */
function LoaderDemo(props) {
  const {
    size = 'md',
    color = 'blue',
  } = props;

  const sizes = ['xs', 'sm', 'md', 'lg', 'xl'];

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div>
              <p style={{ margin: '0 0 0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>
                Single Loader ({size})
              </p>
              <Loader size={size} color={color} />
            </div>
            <div>
              <p style={{ margin: '0 0 0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>
                All Sizes
              </p>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                {sizes.map((s) => (
                  <Loader key={s} size={s} color={color} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="demo-props">
          <details open>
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
              {JSON.stringify({
                size,
                color,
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
export function hydrateLoader(element, props) {
  const root = createRoot(element);
  root.render(<LoaderDemo {...props} />);
}

// Default export for convenience
export default hydrateLoader;
