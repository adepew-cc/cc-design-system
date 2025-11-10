import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Badge, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * BadgeDemo - Interactive badge component demo using ClearCo UI
 *
 * @param {Object} props - Props for the badge
 * @param {string} props.variant - Badge variant (filled, light, outline, dot)
 * @param {string} props.color - Badge color
 * @param {string} props.size - Badge size (xs, sm, md, lg, xl)
 */
function BadgeDemo(props) {
  const [count, setCount] = useState(1);

  const {
    variant = 'filled',
    color = 'blue',
    size = 'md',
  } = props;

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <Badge
              variant={variant}
              color={color}
              size={size}
            >
              Badge {count}
            </Badge>
            <button
              onClick={() => setCount(count + 1)}
              style={{
                padding: '0.5rem 1rem',
                background: '#0066cc',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.875rem'
              }}
            >
              Increment Count
            </button>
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
                variant,
                color,
                size,
                count,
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
export function hydrateBadge(element, props) {
  const root = createRoot(element);
  root.render(<BadgeDemo {...props} />);
}

// Default export for convenience
export default hydrateBadge;
