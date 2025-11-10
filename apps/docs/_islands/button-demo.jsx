import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * ButtonDemo - Interactive button component demo using ClearCo UI
 *
 * @param {Object} props - Props for the button
 * @param {string} props.variant - Button variant (primary, secondary, subtle, etc.)
 * @param {string} props.size - Button size (xs, sm, md, lg, xl)
 * @param {string} props.label - Button label text
 * @param {boolean} props.disabled - Whether button is disabled
 * @param {boolean} props.loading - Whether button shows loading state
 * @param {string} props.color - Button color theme
 */
export function ButtonDemo(props) {
  const [clickCount, setClickCount] = useState(0);

  const {
    variant = 'filled',
    size = 'md',
    label = 'Click Me',
    disabled = false,
    loading = false,
    color = 'blue',
    fullWidth = false,
  } = props;

  const handleClick = () => {
    setClickCount(count => count + 1);
  };

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <Button
            variant={variant}
            size={size}
            disabled={disabled === 'true' || disabled === true}
            loading={loading === 'true' || loading === true}
            color={color}
            fullWidth={fullWidth === 'true' || fullWidth === true}
            onClick={handleClick}
          >
            {label}
          </Button>
          {clickCount > 0 && (
            <p
              className="demo-feedback"
              style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#666' }}
            >
              Clicked {clickCount} time{clickCount === 1 ? '' : 's'}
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
                variant,
                size,
                label,
                disabled,
                loading,
                color,
                fullWidth,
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
export function hydrateButton(element, props) {
  const root = createRoot(element);
  root.render(<ButtonDemo {...props} />);
}

// Default export for convenience
export default hydrateButton;
