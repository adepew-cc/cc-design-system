import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Avatar, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * AvatarDemo - Interactive avatar component demo using ClearCo UI
 *
 * @param {Object} props - Props for the avatar
 * @param {string} props.src - Image source URL
 * @param {string} props.alt - Alt text
 * @param {string} props.size - Avatar size (xs, sm, md, lg, xl)
 * @param {string} props.color - Avatar color
 */
function AvatarDemo(props) {
  const [imageError, setImageError] = useState(false);

  const {
    src = 'https://i.pravatar.cc/150?img=1',
    alt = 'User avatar',
    size = 'md',
    color = 'blue',
  } = props;

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <Avatar
              src={imageError ? undefined : src}
              alt={alt}
              size={size}
              color={color}
            />
            <div>
              <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: 600 }}>
                {alt}
              </p>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: '#666' }}>
                Size: {size}
              </p>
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
                src,
                alt,
                size,
                color,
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
export function hydrateAvatar(element, props) {
  const root = createRoot(element);
  root.render(<AvatarDemo {...props} />);
}

// Default export for convenience
export default hydrateAvatar;
