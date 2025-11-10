/**
 * CommonJS entry point for @clearcompany/eleventy-plugin-component-shortcodes
 * This is a wrapper that dynamically imports the ESM version
 */

module.exports = async function(eleventyConfig, options = {}) {
  console.log('[Plugin] Loading componentShortcodesPlugin...');

  // Dynamically import the ESM module
  const { default: componentShortcodesPlugin } = await import('./index.js');
  console.log('[Plugin] ESM module imported, calling plugin function...');

  // Call the plugin function
  const result = componentShortcodesPlugin(eleventyConfig, options);
  console.log('[Plugin] Plugin function called successfully');

  return result;
};

// Also export named exports for backwards compatibility
module.exports.registerPairedShortcode = async function(...args) {
  const { registerPairedShortcode } = await import('./lib/paired-helpers.js');
  return registerPairedShortcode(...args);
};

module.exports.getComponent = async function(...args) {
  const { getComponent } = await import('./lib/component-registry.js');
  return getComponent(...args);
};

module.exports.getAllComponentNames = async function(...args) {
  const { getAllComponentNames } = await import('./lib/component-registry.js');
  return getAllComponentNames(...args);
};
