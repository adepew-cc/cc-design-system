import React from 'react';
import { createRoot } from 'react-dom/client';
import { Card, ThemeProvider } from '@clearcompany/clearco-ui';

/**
 * Web Component wrapper for ClearCo UI Card
 *
 * Usage in Nunjucks/HTML:
 * <ui-card padding="lg">
 *   <h3 slot="title">Card Title</h3>
 *   <p>Card content goes here</p>
 * </ui-card>
 */
class UICard extends HTMLElement {
  connectedCallback() {
    // Get attributes
    const padding = this.getAttribute('padding') || 'md';
    const radius = this.getAttribute('radius') || 'md';
    const withBorder = this.hasAttribute('with-border') || true;
    const shadow = this.getAttribute('shadow') || 'sm';

    // Extract title from slot if present
    const titleElement = this.querySelector('[slot="title"]');
    const title = titleElement ? titleElement.innerHTML : null;

    // Get remaining content (excluding title slot)
    if (titleElement) {
      titleElement.remove();
    }
    const content = this.innerHTML;

    // Create root and render React component
    const root = createRoot(this);
    root.render(
      <ThemeProvider>
        <Card
          padding={padding}
          radius={radius}
          withBorder={withBorder}
          shadow={shadow}
        >
          {title && (
            <Card.Section>
              <div dangerouslySetInnerHTML={{ __html: title }} />
            </Card.Section>
          )}
          <div dangerouslySetInnerHTML={{ __html: content }} />
        </Card>
      </ThemeProvider>
    );
  }

  disconnectedCallback() {
    // Cleanup when element is removed
    if (this._root) {
      this._root.unmount();
    }
  }
}

// Register the custom element
if (!customElements.get('ui-card')) {
  customElements.define('ui-card', UICard);
}

export default UICard;
