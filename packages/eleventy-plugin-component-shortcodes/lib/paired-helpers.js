/**
 * Paired Shortcode Helper Utilities
 * Simplifies creating paired shortcodes that work across Liquid and Nunjucks
 */

/**
 * Create a Nunjucks Custom Tag from a simple shortcode function
 * This allows paired shortcodes to work properly in Nunjucks templates
 *
 * @param {string} tagName - Name of the tag (e.g., 'alert', 'callout')
 * @param {Function} shortcodeFn - Function that takes (content, ...args) and returns HTML string
 * @returns {Function} Nunjucks tag extension constructor
 */
export function createNunjucksTag(tagName, shortcodeFn) {
  return function(nunjucksEngine) {
    return new (function() {
      this.tags = [tagName];

      this.parse = function(parser, nodes, lexer) {
        const tok = parser.nextToken();
        const args = parser.parseSignature(null, true);
        parser.advanceAfterBlockEnd(tok.value);

        const body = parser.parseUntilBlocks(`end${tagName}`);
        parser.advanceAfterBlockEnd();

        return new nodes.CallExtensionAsync(this, 'run', args, [body]);
      };

      this.run = function(context, ...argsWithBodyAndCallback) {
        // Last argument is always the callback
        const callback = argsWithBodyAndCallback.pop();
        // Second to last is the body function
        const body = argsWithBodyAndCallback.pop();
        const content = body();

        // Call the shortcode function with content and remaining args
        const result = shortcodeFn(content, ...argsWithBodyAndCallback);

        callback(null, new nunjucksEngine.runtime.SafeString(result));
      };
    })();
  };
}

/**
 * Register a paired shortcode for both Liquid and Nunjucks
 * This is a convenience wrapper that handles both template engines
 *
 * @param {Object} eleventyConfig - Eleventy configuration object
 * @param {string} name - Shortcode name
 * @param {Function} shortcodeFn - Shortcode function (content, ...args) => string
 */
export function registerPairedShortcode(eleventyConfig, name, shortcodeFn) {
  // Register for Liquid
  eleventyConfig.addPairedLiquidShortcode(name, shortcodeFn);

  // Register for Nunjucks using Custom Tags API
  eleventyConfig.addNunjucksTag(name, createNunjucksTag(name, shortcodeFn));

  // Also register for JavaScript templates if available
  if (typeof eleventyConfig.addJavaScriptFunction === 'function') {
    eleventyConfig.addJavaScriptFunction(name, shortcodeFn);
  }
}

/**
 * Create a batch of related paired shortcodes
 * Useful for creating shortcode families like tabs/tab, accordion/item, etc.
 *
 * @param {Object} eleventyConfig - Eleventy configuration object
 * @param {Object} shortcodes - Object mapping shortcode names to functions
 *
 * @example
 * registerPairedShortcodeBatch(eleventyConfig, {
 *   tabs: (content) => `<div class="tabs">${content}</div>`,
 *   tab: (content, title) => `<div class="tab" data-title="${title}">${content}</div>`
 * });
 */
export function registerPairedShortcodeBatch(eleventyConfig, shortcodes) {
  for (const [name, fn] of Object.entries(shortcodes)) {
    registerPairedShortcode(eleventyConfig, name, fn);
  }
}

/**
 * Create a paired shortcode with props parsing
 * Automatically parses key-value attributes from the tag
 *
 * @param {Function} renderer - Function that receives (content, props) and returns HTML
 * @returns {Function} Shortcode function that can be registered
 *
 * @example
 * const alertShortcode = createPropsShortcode((content, props) => {
 *   return `<div class="alert alert-${props.type}">${content}</div>`;
 * });
 * registerPairedShortcode(eleventyConfig, 'alert', alertShortcode);
 *
 * // Usage: {% alert type="warning" %}Alert content{% endalert %}
 */
export function createPropsShortcode(renderer) {
  return function(content, ...args) {
    // Convert arguments to props object
    // Assumes args come in as alternating key-value pairs from Nunjucks
    const props = {};
    for (let i = 0; i < args.length; i += 2) {
      if (args[i]) {
        props[args[i]] = args[i + 1];
      }
    }

    return renderer(content, props);
  };
}

/**
 * Escape HTML special characters in a string
 * Useful for sanitizing user content in shortcodes
 */
export function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Parse markdown-style attributes from a tag
 * Supports formats like: type="info" icon="check" dismissible
 *
 * @param {string} attributeString - String containing attributes
 * @returns {Object} Parsed attributes object
 *
 * @example
 * parseAttributes('type="info" icon="check" dismissible')
 * // Returns: { type: "info", icon: "check", dismissible: true }
 */
export function parseAttributes(attributeString) {
  const attrs = {};
  const regex = /(\w+)(?:="([^"]*)")?/g;
  let match;

  while ((match = regex.exec(attributeString)) !== null) {
    const [, key, value] = match;
    attrs[key] = value !== undefined ? value : true;
  }

  return attrs;
}

/**
 * Wrap content in a container with optional classes and attributes
 *
 * @param {string} content - Inner HTML content
 * @param {Object} options - Container options
 * @param {string} options.tag - HTML tag name (default: 'div')
 * @param {string|string[]} options.class - CSS classes
 * @param {Object} options.attrs - Additional HTML attributes
 * @param {string} options.id - Element ID
 * @returns {string} HTML string
 */
export function wrapInContainer(content, options = {}) {
  const {
    tag = 'div',
    class: className,
    attrs = {},
    id
  } = options;

  const classes = Array.isArray(className) ? className.join(' ') : className;
  const classAttr = classes ? ` class="${classes}"` : '';
  const idAttr = id ? ` id="${id}"` : '';

  const otherAttrs = Object.entries(attrs)
    .map(([key, value]) => ` ${key}="${escapeHtml(String(value))}"`)
    .join('');

  return `<${tag}${idAttr}${classAttr}${otherAttrs}>${content}</${tag}>`;
}

/**
 * Create a simple paired shortcode from a template function
 * Useful for quickly creating wrapper shortcodes
 *
 * @param {Function} template - Function that receives content and returns HTML
 * @returns {Function} Shortcode function
 *
 * @example
 * const container = createSimplePairedShortcode((content) =>
 *   `<div class="container">${content}</div>`
 * );
 */
export function createSimplePairedShortcode(template) {
  return function(content) {
    return template(content);
  };
}
