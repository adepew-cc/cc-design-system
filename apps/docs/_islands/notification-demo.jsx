import React from 'react';
import { createRoot } from 'react-dom/client';
import { Button, toast, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * NotificationDemo - Interactive notification component demo using ClearCo UI
 *
 * @param {Object} props - Props for the notification
 * @param {string} props.title - Notification title
 * @param {string} props.message - Notification message
 * @param {string} props.type - Notification type (success, error, info, warning)
 */
function NotificationDemo(props) {
  const {
    title = 'Notification',
    message = 'This is a notification message',
    type = 'info',
  } = props;

  const showNotification = () => {
    toast[type]({
      title: title,
      message: message,
    });
  };

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <Button onClick={showNotification}>
            Show {type.charAt(0).toUpperCase() + type.slice(1)} Notification
          </Button>
          <p
            className="demo-feedback"
            style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#666' }}
          >
            Click the button to trigger a notification
          </p>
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
                type,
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
export function hydrateNotification(element, props) {
  const root = createRoot(element);
  root.render(<NotificationDemo {...props} />);
}

// Default export for convenience
export default hydrateNotification;
