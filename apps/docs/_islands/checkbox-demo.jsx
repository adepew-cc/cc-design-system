import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Checkbox, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * CheckboxDemo - Interactive checkbox component demo using ClearCo UI
 *
 * @param {Object} props - Props for the checkbox
 * @param {string} props.label - Checkbox label text
 * @param {string} props.description - Description/help text
 * @param {boolean} props.disabled - Whether checkbox is disabled
 */
function CheckboxDemo(props) {
  const [checked, setChecked] = useState(false);

  const {
    label = 'Accept terms and conditions',
    description = 'You must accept the terms to continue',
    disabled = false,
  } = props;

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <Checkbox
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
            Status: {checked ? 'Checked ✓' : 'Unchecked'}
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
export function hydrateCheckbox(element, props) {
  const root = createRoot(element);
  root.render(<CheckboxDemo {...props} />);
}

// Default export for convenience
export default hydrateCheckbox;
