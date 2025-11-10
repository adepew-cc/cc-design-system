import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { TextArea, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * TextAreaDemo - Interactive textarea component demo using ClearCo UI
 *
 * @param {Object} props - Props for the textarea
 * @param {string} props.label - Textarea label text
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.description - Description/help text
 * @param {boolean} props.required - Whether textarea is required
 * @param {boolean} props.disabled - Whether textarea is disabled
 * @param {number} props.rows - Number of rows
 */
function TextAreaDemo(props) {
  const [value, setValue] = useState('');

  const {
    label = 'Text Area',
    placeholder = 'Enter multiple lines of text...',
    description = 'This is a multiline text area',
    required = false,
    disabled = false,
    rows = 4,
  } = props;

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <TextArea
            label={label}
            placeholder={placeholder}
            description={description}
            required={required === 'true' || required === true}
            disabled={disabled === 'true' || disabled === true}
            rows={parseInt(rows)}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          {value && (
            <p
              className="demo-feedback"
              style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#666' }}
            >
              Character count: {value.length}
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
                rows,
                characterCount: value.length,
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
export function hydrateTextarea(element, props) {
  const root = createRoot(element);
  root.render(<TextAreaDemo {...props} />);
}

// Default export for convenience
export default hydrateTextarea;
