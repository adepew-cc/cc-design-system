/**
 * Component Demo Shortcode
 * Creates interactive Preact island demos for ClearCo UI components
 */

import { getComponent, parseComponentProps } from './component-registry.js';

/**
 * Generate a unique ID for the demo instance
 */
function generateDemoId(componentType) {
  return `demo-${componentType}-${Math.random().toString(36).substring(2, 11)}`;
}

/**
 * Parse YAML-like content into props object
 */
export function parsePropsContent(content) {
  const props = {};

  content.trim().split('\n').forEach(line => {
    const trimmedLine = line.trim();
    if (!trimmedLine) return;

    const colonIndex = trimmedLine.indexOf(':');
    if (colonIndex === -1) return;

    const key = trimmedLine.substring(0, colonIndex).trim();
    const value = trimmedLine.substring(colonIndex + 1).trim();

    // Try to parse as JSON if it looks like an object/array
    if ((value.startsWith('{') || value.startsWith('[')) &&
        (value.endsWith('}') || value.endsWith(']'))) {
      try {
        props[key] = JSON.parse(value);
      } catch {
        props[key] = value;
      }
    } else {
      props[key] = value;
    }
  });

  return props;
}

/**
 * Create the component demo shortcode function
 */
export function createComponentDemoShortcode(options = {}) {
  const config = {
    islandPath: options.islandPath || '/js/islands/',
    loadingMessage: options.loadingMessage || 'Loading component demo...',
    errorMessage: options.errorMessage || 'Failed to load component demo',
    validateProps: options.validateProps !== false, // default true
    ...options
  };

  return function componentDemoShortcode(content, componentType, additionalOptions = {}) {
    // Parse props from content
    const parsedProps = parsePropsContent(content);

    // Validate and parse props based on component registry
    let props = parsedProps;
    if (config.validateProps) {
      try {
        const component = getComponent(componentType);
        if (component) {
          props = parseComponentProps(componentType, parsedProps);
        }
      } catch (error) {
        console.warn(`Component demo validation warning for "${componentType}":`, error.message);
      }
    }

    // Merge with additional options passed directly
    const finalProps = { ...props, ...additionalOptions };

    // Generate unique ID for this demo instance
    const id = generateDemoId(componentType);

    // Create the island markup using @11ty/is-land
    // Script content must remain on a single line to work correctly in browsers
    const scriptContent = `const el = document.getElementById('${id}'); const props = JSON.parse(el.dataset.props || '{}'); import('${config.islandPath}${componentType}-demo.js').then(module => { const hydrateFunction = module['hydrate' + '${componentType.charAt(0).toUpperCase() + componentType.slice(1)}'] || module.hydrate || module.default; if (hydrateFunction) { hydrateFunction(el, props); } else { throw new Error('No hydration function found'); } }).catch(err => { console.error('Failed to load island component:', err); el.innerHTML = '<div class="demo-error">${config.errorMessage}</div>'; });`;

    // Output with blank lines and proper line breaks to ensure markdown processes subsequent content correctly
    // The closing </is-land> tag must be on its own line to prevent markdown processor confusion
    return `\n\n<is-land on:visible>\n<div id="${id}" class="component-demo" data-component="${componentType}" data-props='${JSON.stringify(finalProps)}'><div class="demo-loading">${config.loadingMessage}</div></div>\n<script type="module">${scriptContent}</script>\n</is-land>\n\n`;
  };
}

/**
 * Create a Nunjucks Custom Tag for component demos
 * This is required for proper paired shortcode support in Nunjucks
 */
export function createComponentDemoNunjucksTag(nunjucksEngine, shortcodeFn) {
  return new (function() {
    this.tags = ['componentDemo'];

    this.parse = function(parser, nodes, lexer) {
      // Get the tag token
      const tok = parser.nextToken();

      // Parse arguments (component type and any additional args)
      const args = parser.parseSignature(null, true);
      parser.advanceAfterBlockEnd(tok.value);

      // Parse content until closing tag
      const body = parser.parseUntilBlocks('endcomponentDemo');
      parser.advanceAfterBlockEnd();

      return new nodes.CallExtensionAsync(this, 'run', args, [body]);
    };

    this.run = function(context, componentType, body, callback) {
      // Get the body content
      const content = body();

      // Call the shortcode function
      const result = shortcodeFn(content, componentType);

      // Return as safe string
      callback(null, new nunjucksEngine.runtime.SafeString(result));
    };
  })();
}

/**
 * Register component demo shortcode for all template engines
 */
export function registerComponentDemoShortcode(eleventyConfig, options = {}) {
  console.log('[Plugin] Registering componentDemo shortcode...');

  const shortcodeFn = createComponentDemoShortcode(options);

  // Register for Liquid
  console.log('[Plugin] Registering componentDemo for Liquid');
  eleventyConfig.addPairedLiquidShortcode('componentDemo', shortcodeFn);

  // Register for Nunjucks using Custom Tags API
  console.log('[Plugin] Registering componentDemo for Nunjucks');
  eleventyConfig.addNunjucksTag('componentDemo', function(nunjucksEngine) {
    return createComponentDemoNunjucksTag(nunjucksEngine, shortcodeFn);
  });

  // Also register for JavaScript templates if needed
  if (typeof eleventyConfig.addJavaScriptFunction === 'function') {
    eleventyConfig.addJavaScriptFunction('componentDemo', shortcodeFn);
  }

  console.log('[Plugin] componentDemo shortcode registered successfully');

  return shortcodeFn;
}
