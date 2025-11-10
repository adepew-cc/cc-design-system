import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Modal, Button, ThemeProvider } from '@clearcompany/clearco-ui';

// Import ClearCo UI styles
import '@clearcompany/clearco-ui/lib/main.css';

/**
 * ModalDemo - Interactive modal component demo using ClearCo UI
 *
 * @param {Object} props - Props for the modal
 * @param {string} props.title - Modal title
 * @param {string} props.size - Modal size (sm, md, lg, xl)
 */
function ModalDemo(props) {
  const [opened, setOpened] = useState(false);

  const {
    title = 'Modal Title',
    size = 'md',
  } = props;

  return (
    <ThemeProvider>
      <div className="component-demo-container">
        <div className="demo-preview">
          <Button onClick={() => setOpened(true)}>
            Open Modal
          </Button>

          <Modal
            opened={opened}
            onClose={() => setOpened(false)}
            title={title}
            size={size}
          >
            <div style={{ padding: '1rem' }}>
              <p>This is the modal content. You can put any content here.</p>
              <p style={{ marginTop: '0.5rem' }}>
                Click the close button or outside the modal to dismiss it.
              </p>
            </div>
          </Modal>

          <p
            className="demo-feedback"
            style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#666' }}
          >
            Modal is currently: {opened ? 'Open' : 'Closed'}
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
export function hydrateModal(element, props) {
  const root = createRoot(element);
  root.render(<ModalDemo {...props} />);
}

// Default export for convenience
export default hydrateModal;
