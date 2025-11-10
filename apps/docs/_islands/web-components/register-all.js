/**
 * Web Components Registration
 *
 * This file registers all ClearCo UI web components for use throughout the documentation site.
 * Import this in the base layout to make components available globally.
 */

import UIButton from './ui-button.jsx';
// import UICard from './ui-card.jsx'; // TODO: Add when Card component is available in clearco-ui

// Components are automatically registered when imported
// due to the customElements.define() calls in each component file

console.log('✅ ClearCo UI Web Components registered:', {
  'ui-button': '✓'
  // 'ui-card': '✓' // TODO: Add when Card component is available
});

// Export for potential programmatic access
export { UIButton };
