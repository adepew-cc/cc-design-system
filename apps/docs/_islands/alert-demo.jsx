import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AlertBanner, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * AlertDemo - Interactive alert banner component demo using ClearCo UI
 *
 * @param {Object} props - Props for the alert
 * @param {string} props.title - Alert title
 * @param {string} props.message - Alert message
 * @param {string} props.severity - Alert severity (info, success, warning, error)
 * @param {boolean} props.closable - Whether alert can be closed
 */
function AlertDemo(props) {
  const [visible, setVisible] = useState(true);

  const {
    title = 'Information',
    message = 'This is an informational alert message.',
    severity = 'info',
    closable = true,
  } = props;

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          {visible ? (
            <AlertBanner
              title={title}
              severity={severity}
              onClose={closable === 'true' || closable === true ? () => setVisible(false) : undefined}
            >
              {message}
            </AlertBanner>
          ) : (
            <div>
              <p style={{ color: '#666', fontSize: '0.875rem' }}>Alert was closed</p>
              <button
                onClick={() => setVisible(true)}
                style={{
                  marginTop: '0.5rem',
                  padding: '0.5rem 1rem',
                  background: '#0066cc',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Show Alert Again
              </button>
            </div>
          )}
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
                title,
                message,
                severity,
                closable,
                visible,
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
export function hydrateAlert(element, props) {
  const root = createRoot(element);
  root.render(<AlertDemo {...props} />);
}

// Default export for convenience
export default hydrateAlert;
