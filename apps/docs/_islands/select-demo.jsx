import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Select, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * SelectDemo - Interactive select component demo using ClearCo UI
 *
 * @param {Object} props - Props for the select
 * @param {string} props.label - Select label text
 * @param {string} props.placeholder - Placeholder text
 * @param {boolean} props.disabled - Whether select is disabled
 * @param {boolean} props.searchable - Whether select is searchable
 */
function SelectDemo(props) {
  const [value, setValue] = useState(null);

  const {
    label = 'Select an Option',
    placeholder = 'Choose one...',
    disabled = false,
    searchable = false,
  } = props;

  const data = [
    { value: 'react', label: 'React' },
    { value: 'vue', label: 'Vue' },
    { value: 'angular', label: 'Angular' },
    { value: 'svelte', label: 'Svelte' },
  ];

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <Select
            label={label}
            placeholder={placeholder}
            data={data}
            disabled={disabled === 'true' || disabled === true}
            searchable={searchable === 'true' || searchable === true}
            value={value}
            onChange={setValue}
          />
          {value && (
            <p
              className="demo-feedback"
              style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#666' }}
            >
              Selected: {value}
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
                disabled,
                searchable,
                value,
                options: data.length,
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
export function hydrateSelect(element, props) {
  const root = createRoot(element);
  root.render(<SelectDemo {...props} />);
}

// Default export for convenience
export default hydrateSelect;
