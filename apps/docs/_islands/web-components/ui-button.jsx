import React from 'react';
import { createRoot } from 'react-dom/client';
import { Button, ThemeProvider } from '@clearcompany/clearco-ui';

/**
 * Web Component wrapper for ClearCo UI Button
 *
 * Usage in Nunjucks/HTML:
 * <ui-button variant="filled" size="md" color="blue">Click me</ui-button>
 * <ui-button variant="subtle" component="a" href="/login">Sign In</ui-button>
 */
class UIButton extends HTMLElement {
  connectedCallback() {
    // Get attributes
    const variant = this.getAttribute('variant') || 'filled';
    const size = this.getAttribute('size') || 'md';
    const color = this.getAttribute('color') || 'blue';
    const component = this.getAttribute('component') || 'button';
    const href = this.getAttribute('href');
    const fullWidth = this.hasAttribute('full-width');
    const disabled = this.hasAttribute('disabled');

    // Get slot content (children)
    const content = this.innerHTML;

    // Create root and render React component
    const root = createRoot(this);
    root.render(
      <ThemeProvider>
        <Button
          variant={variant}
          size={size}
          color={color}
          component={component}
          href={href}
          fullWidth={fullWidth}
          disabled={disabled}
          dangerouslySetInnerHTML={{ __html: content }}
        />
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
if (!customElements.get('ui-button')) {
  customElements.define('ui-button', UIButton);
}

export default UIButton;
