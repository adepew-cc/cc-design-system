/**
 * @clearcompany/eleventy-plugin-component-shortcodes
 * Eleventy plugin for ClearCo UI component demos and documentation shortcodes
 */

import { registerComponentDemoShortcode } from './lib/component-demo.js';
import { registerDocShortcodes } from './lib/doc-shortcodes.js';
import { registerPairedShortcode } from './lib/paired-helpers.js';

// Re-export utilities for advanced usage
export { registerPairedShortcode } from './lib/paired-helpers.js';
export { getComponent, getAllComponentNames, parseComponentProps } from './lib/component-registry.js';
export { createComponentDemoShortcode } from './lib/component-demo.js';

/**
 * Default plugin configuration
 */
export default function componentShortcodesPlugin(eleventyConfig, options = {}) {
  console.log('[Plugin] componentShortcodesPlugin function called');

  // Version check for Eleventy 3.x
  try {
    if (typeof eleventyConfig.versionCheck === 'function') {
      eleventyConfig.versionCheck('>=3.0.0');
    }
  } catch (e) {
    console.warn(`[@clearcompany/eleventy-plugin-component-shortcodes] ${e.message}`);
  }

  // Merge with default options
  const config = {
    // Component demo configuration
    componentDemo: {
      enabled: true,
      islandPath: '/js/islands/',
      loadingMessage: 'Loading component demo...',
      errorMessage: 'Failed to load component demo',
      validateProps: true,
      ...options.componentDemo
    },

    // Documentation shortcodes configuration
    docShortcodes: {
      enabled: true,
      alert: true,
      callout: true,
      code: true,
      demo: true,
      tabs: true,
      details: true,
      grid: true,
      card: true,
      badge: true,
      ...options.docShortcodes
    },

    // Custom user-defined shortcodes
    customShortcodes: options.customShortcodes || [],

    ...options
  };

  // Register component demo shortcode if enabled
  if (config.componentDemo.enabled) {
    registerComponentDemoShortcode(eleventyConfig, config.componentDemo);
  }

  // Register documentation shortcodes if enabled
  if (config.docShortcodes.enabled) {
    registerDocShortcodes(eleventyConfig, config.docShortcodes);
  }

  // Register custom user-defined shortcodes
  if (config.customShortcodes && Array.isArray(config.customShortcodes)) {
    for (const shortcode of config.customShortcodes) {
      if (shortcode.name && shortcode.fn) {
        registerPairedShortcode(eleventyConfig, shortcode.name, shortcode.fn);
      }
    }
  }
}
