import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Progress, Button, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * ProgressDemo - Interactive progress component demo using ClearCo UI
 *
 * @param {Object} props - Props for the progress
 * @param {string} props.color - Progress color
 * @param {string} props.size - Progress size (xs, sm, md, lg, xl)
 */
function ProgressDemo(props) {
  const [value, setValue] = useState(0);
  const [animating, setAnimating] = useState(false);

  const {
    color = 'blue',
    size = 'md',
  } = props;

  useEffect(() => {
    if (animating) {
      const interval = setInterval(() => {
        setValue((prev) => {
          if (prev >= 100) {
            setAnimating(false);
            return 100;
          }
          return prev + 1;
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [animating]);

  const startAnimation = () => {
    setValue(0);
    setAnimating(true);
  };

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <div>
            <Progress value={value} color={color} size={size} />
            <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#666' }}>
              Progress: {value}%
            </p>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
              <Button onClick={startAnimation} disabled={animating} size="sm">
                Animate Progress
              </Button>
              <Button
                onClick={() => setValue(0)}
                disabled={animating}
                variant="outline"
                size="sm"
              >
                Reset
              </Button>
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
                color,
                size,
                value,
                animating,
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
export function hydrateProgress(element, props) {
  const root = createRoot(element);
  root.render(<ProgressDemo {...props} />);
}

// Default export for convenience
export default hydrateProgress;
