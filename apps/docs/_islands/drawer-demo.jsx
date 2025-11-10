import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Drawer, Button, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * DrawerDemo - Interactive drawer component demo using ClearCo UI
 *
 * @param {Object} props - Props for the drawer
 * @param {string} props.title - Drawer title
 * @param {string} props.position - Drawer position (left, right, top, bottom)
 * @param {string} props.size - Drawer size (xs, sm, md, lg, xl)
 */
function DrawerDemo(props) {
  const [opened, setOpened] = useState(false);

  const {
    title = 'Drawer Title',
    position = 'right',
    size = 'md',
  } = props;

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <Button onClick={() => setOpened(true)}>
            Open Drawer ({position})
          </Button>

          <Drawer
            opened={opened}
            onClose={() => setOpened(false)}
            title={title}
            position={position}
            size={size}
          >
            <div style={{ padding: '1rem' }}>
              <p>This is the drawer content sliding from the {position}.</p>
              <p style={{ marginTop: '0.5rem' }}>
                You can put navigation, forms, or any content here.
              </p>
            </div>
          </Drawer>

          <p
            className="demo-feedback"
            style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#666' }}
          >
            Drawer is currently: {opened ? 'Open' : 'Closed'}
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
                position,
                size,
                opened,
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
export function hydrateDrawer(element, props) {
  const root = createRoot(element);
  root.render(<DrawerDemo {...props} />);
}

// Default export for convenience
export default hydrateDrawer;
