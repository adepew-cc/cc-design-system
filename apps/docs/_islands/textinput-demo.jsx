import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { TextInput, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * TextInputDemo - Interactive text input component demo using ClearCo UI
 *
 * @param {Object} props - Props for the text input
 * @param {string} props.label - Input label text
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.description - Description/help text
 * @param {boolean} props.required - Whether input is required
 * @param {boolean} props.disabled - Whether input is disabled
 * @param {string} props.error - Error message
 */
function TextInputDemo(props) {
  const [value, setValue] = useState('');

  const {
    label = 'Text Input',
    placeholder = 'Enter text here...',
    description = 'This is a text input field',
    required = false,
    disabled = false,
    error = '',
  } = props;

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <TextInput
            label={label}
            placeholder={placeholder}
            description={description}
            required={required === 'true' || required === true}
            disabled={disabled === 'true' || disabled === true}
            error={error}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          {value && (
            <p
              className="demo-feedback"
              style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#666' }}
            >
              Current value: "{value}"
            </p>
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
                label,
                placeholder,
                description,
                required,
                disabled,
                error,
                value,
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
export function hydrateTextinput(element, props) {
  const root = createRoot(element);
  root.render(<TextInputDemo {...props} />);
}

// Default export for convenience
export default hydrateTextinput;
