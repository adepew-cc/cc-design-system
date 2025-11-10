import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Switch, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * SwitchDemo - Interactive switch component demo using ClearCo UI
 *
 * @param {Object} props - Props for the switch
 * @param {string} props.label - Switch label text
 * @param {string} props.description - Description/help text
 * @param {boolean} props.disabled - Whether switch is disabled
 */
function SwitchDemo(props) {
  const [checked, setChecked] = useState(false);

  const {
    label = 'Enable notifications',
    description = 'Receive email notifications',
    disabled = false,
  } = props;

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <Switch
            label={label}
            description={description}
            disabled={disabled === 'true' || disabled === true}
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
          <p
            className="demo-feedback"
            style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#666' }}
          >
            Status: {checked ? 'ON' : 'OFF'}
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
                label,
                description,
                disabled,
                checked,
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
export function hydrateSwitch(element, props) {
  const root = createRoot(element);
  root.render(<SwitchDemo {...props} />);
}

// Default export for convenience
export default hydrateSwitch;
