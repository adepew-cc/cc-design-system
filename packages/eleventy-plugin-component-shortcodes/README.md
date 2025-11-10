# @clearcompany/eleventy-plugin-component-shortcodes

Eleventy plugin for ClearCo UI component demos and documentation shortcodes.

## Features

- **Component Demos**: Interactive ClearCo UI component demonstrations using Preact islands
- **Paired Shortcodes**: Custom Nunjucks and Liquid shortcodes with full paired syntax support
- **Component Registry**: Built-in registry of 25+ ClearCo UI components with prop validation
- **Documentation Shortcodes**: Ready-to-use shortcodes for alerts, callouts, code blocks, and more
- **Progressive Enhancement**: @11ty/is-land integration for lazy-loaded interactive demos
- **ESM/CommonJS Support**: Works in both ESM and CommonJS projects

## Installation

```bash
# Using pnpm
pnpm add @clearcompany/eleventy-plugin-component-shortcodes

# Using npm
npm install @clearcompany/eleventy-plugin-component-shortcodes

# Using yarn
yarn add @clearcompany/eleventy-plugin-component-shortcodes
```

## Quick Start

### Basic Setup (CommonJS)

```javascript
// eleventy.config.cjs
const componentShortcodesPlugin = require("@clearcompany/eleventy-plugin-component-shortcodes/.eleventy.cjs");

module.exports = async function(eleventyConfig) {
  // Add the plugin
  await eleventyConfig.addPlugin(componentShortcodesPlugin);

  return {
    dir: {
      input: ".",
      output: "_site"
    }
  };
};
```

### Basic Setup (ESM)

```javascript
// eleventy.config.js
import componentShortcodesPlugin from "@clearcompany/eleventy-plugin-component-shortcodes";

export default async function(eleventyConfig) {
  // Add the plugin
  eleventyConfig.addPlugin(componentShortcodesPlugin);

  return {
    dir: {
      input: ".",
      output: "_site"
    }
  };
}
```

## Usage

### Component Demos

Create interactive component demonstrations in your markdown files:

```markdown
{% componentDemo "button" %}
variant: filled
size: md
label: Click Me!
color: blue
{% endcomponentDemo %}
```

**Nunjucks syntax:**
```nunjucks
{% componentDemo "button" %}
variant: outline
size: lg
label: Outline Button
color: green
{% endcomponentDemo %}
```

**Liquid syntax:**
```liquid
{% componentDemo "button" %}
variant: subtle
size: sm
label: Subtle Button
color: red
{% endcomponentDemo %}
```

### Supported Components

The plugin includes a comprehensive component registry with 25+ components across 5 categories:

#### Form Components
- **button** - Interactive button with variants (filled, outline, subtle, light, white, default, transparent)
- **textinput** - Text input field
- **textarea** - Multi-line text area
- **select** - Dropdown select menu
- **checkbox** - Checkbox input
- **radio** - Radio button input
- **switch** - Toggle switch

#### Feedback Components
- **alert** - Alert messages (info, warning, error, success)
- **notification** - Toast-style notifications
- **badge** - Status badges
- **progress** - Progress indicator
- **loader** - Loading spinner

#### Data Display Components
- **card** - Content card
- **table** - Data table
- **accordion** - Collapsible content
- **avatar** - User avatar

#### Navigation Components
- **tabs** - Tabbed interface
- **pagination** - Page navigation

#### Overlay Components
- **modal** - Modal dialog
- **drawer** - Slide-out drawer
- **tooltip** - Hover tooltip
- **popover** - Click popover

### Component Props

Each component supports specific props. For example, the Button component:

```markdown
{% componentDemo "button" %}
variant: filled           # filled, outline, subtle, light, white, default, transparent
size: md                  # xs, sm, md, lg, xl, compact-xs, compact-sm, compact-md, compact-lg, compact-xl
label: Primary Button
color: blue               # blue, green, red, yellow, gray, etc.
disabled: false           # true/false
loading: false            # true/false
fullWidth: false          # true/false
{% endcomponentDemo %}
```

### Documentation Shortcodes

The plugin includes 9 documentation shortcodes (can be enabled/disabled in configuration):

#### Alert

```markdown
{% alert "info", "Important Note" %}
This is an informational alert message.
{% endalert %}
```

#### Callout

```markdown
{% callout "Tip" %}
Use this feature to improve performance.
{% endcallout %}
```

#### Code Block

```markdown
{% code "javascript", "Example.js" %}
console.log('Hello, world!');
{% endcode %}
```

#### Demo Container

```markdown
{% demo %}
Your demo content here
{% enddemo %}
```

#### Tabs

```markdown
{% tabs %}
{% tab "JavaScript" %}
JavaScript code here
{% endtab %}
{% tab "TypeScript" %}
TypeScript code here
{% endtab %}
{% endtabs %}
```

#### Details/Accordion

```markdown
{% details "Click to expand" %}
Hidden content here
{% enddetails %}
```

#### Grid

```markdown
{% grid "3" %}
Column 1
Column 2
Column 3
{% endgrid %}
```

#### Card

```markdown
{% card "Card Title" %}
Card content here
{% endcard %}
```

#### Badge

```markdown
{% badge "success" %}
New Feature
{% endbadge %}
```

## Configuration

### Default Configuration

```javascript
await eleventyConfig.addPlugin(componentShortcodesPlugin, {
  // Component demo configuration
  componentDemo: {
    enabled: true,
    islandPath: '/js/islands/',
    loadingMessage: 'Loading component demo...',
    errorMessage: 'Failed to load component demo',
    validateProps: true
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
    badge: true
  },

  // Custom shortcodes
  customShortcodes: []
});
```

### Custom Configuration Example

```javascript
await eleventyConfig.addPlugin(componentShortcodesPlugin, {
  componentDemo: {
    islandPath: '/assets/islands/',        // Custom island path
    loadingMessage: 'Loading...',          // Custom loading message
    errorMessage: 'Could not load demo',   // Custom error message
    validateProps: false                   // Disable prop validation
  },

  docShortcodes: {
    enabled: true,
    alert: true,      // Enable alert shortcode
    callout: false,   // Disable callout shortcode
    tabs: true        // Enable tabs shortcode
  }
});
```

### Adding Custom Shortcodes

```javascript
await eleventyConfig.addPlugin(componentShortcodesPlugin, {
  customShortcodes: [
    {
      name: 'highlight',
      fn: function(content, color = 'yellow') {
        return `<mark style="background-color: ${color}">${content}</mark>`;
      }
    },
    {
      name: 'quote',
      fn: function(content, author = '') {
        return `<blockquote>
          <p>${content}</p>
          ${author ? `<cite>— ${author}</cite>` : ''}
        </blockquote>`;
      }
    }
  ]
});
```

## Advanced Usage

### Component Registry Access

You can access the component registry programmatically:

```javascript
import {
  getComponent,
  getAllComponentNames,
  parseComponentProps
} from '@clearcompany/eleventy-plugin-component-shortcodes';

// Get a specific component
const buttonComponent = getComponent('button');

// Get all component names
const componentNames = getAllComponentNames();

// Parse and validate component props
const props = parseComponentProps('button', {
  variant: 'filled',
  size: 'md',
  label: 'Click Me'
});
```

### Creating Custom Paired Shortcodes

```javascript
import { registerPairedShortcode } from '@clearcompany/eleventy-plugin-component-shortcodes';

export default function(eleventyConfig) {
  registerPairedShortcode(
    eleventyConfig,
    'myShortcode',
    function(content, arg1, arg2) {
      return `<div class="my-shortcode">${content}</div>`;
    }
  );
}
```

### Component Demo Shortcode Factory

```javascript
import { createComponentDemoShortcode } from '@clearcompany/eleventy-plugin-component-shortcodes';

const myCustomDemo = createComponentDemoShortcode({
  islandPath: '/my-islands/',
  loadingMessage: 'Please wait...',
  errorMessage: 'Demo failed to load',
  validateProps: true
});

// Use in Eleventy config
eleventyConfig.addPairedShortcode('myDemo', myCustomDemo);
```

## How It Works

### Component Demos

The component demo shortcode generates HTML with the following structure:

```html
<is-land on:visible>
  <div id="demo-button-abc123"
       class="component-demo"
       data-component="button"
       data-props='{"variant":"filled","size":"md","label":"Click Me!","color":"blue"}'>
    <div class="demo-loading">Loading component demo...</div>
  </div>
  <script type="module">
    const el = document.getElementById('demo-button-abc123');
    const props = JSON.parse(el.dataset.props || '{}');
    import('/js/islands/button-demo.js').then(module => {
      const hydrateFunction = module.hydrateButton || module.default;
      if (hydrateFunction) {
        hydrateFunction(el, props);
      }
    }).catch(err => {
      console.error('Failed to load island component:', err);
      el.innerHTML = '<div class="demo-error">Failed to load component demo</div>';
    });
  </script>
</is-land>
```

### Island Hydration

Each component demo expects a corresponding island file at `{islandPath}/{componentType}-demo.js`:

```javascript
// /js/islands/button-demo.js
import { h, render } from 'preact';
import { Button } from '@clearcompany/clearco-ui';

export function hydrateButton(element, props) {
  render(
    h(Button, props, props.label),
    element
  );
}
```

### Progressive Enhancement

Component demos use [@11ty/is-land](https://github.com/11ty/is-land) for progressive enhancement:
- Islands only load when visible (`on:visible`)
- Reduces initial page load
- Improves performance
- Graceful degradation

## Requirements

- Eleventy >=3.0.0
- @11ty/is-land (for component demos)
- @clearcompany/clearco-ui (for component demos)
- Preact (for component island hydration)

## Browser Support

The plugin generates modern JavaScript that works in:
- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)

For older browser support, consider adding a build step with Babel or similar.

## Troubleshooting

### Shortcode not found

**Error**: `unknown block tag: componentDemo`

**Solutions**:
1. Ensure the plugin is loaded in your Eleventy config
2. Verify you're using `eleventy.config.cjs` (not `.eleventy.cjs`) for Eleventy 3.x
3. Make sure the config function is `async` and you `await` the plugin

### Template engine mismatch

**Error**: Shortcodes work in Nunjucks but not Liquid (or vice versa)

**Solution**: Add `templateEngineOverride` to your front matter:

```markdown
---
templateEngineOverride: njk, md
---
```

### Component demo not rendering

**Checklist**:
1. Verify the island file exists at the correct path
2. Check browser console for JavaScript errors
3. Ensure @11ty/is-land is included in your page
4. Verify the component name matches the registry

### Props not parsing correctly

**Issue**: Props appearing as strings instead of proper types

**Solution**: Use JSON syntax for objects/arrays:

```markdown
{% componentDemo "table" %}
columns: ["Name", "Age", "Email"]
data: [{"name": "John", "age": 30, "email": "john@example.com"}]
{% endcomponentDemo %}
```

## Examples

See the [ClearCompany Design System documentation](https://design.clearcompany.com) for live examples.

### Example: Button Showcase

```markdown
---
layout: layouts/base.njk
title: Button Components
templateEngineOverride: njk, md
---

# Button Components

## Primary Button

{% componentDemo "button" %}
variant: filled
size: md
label: Primary Action
color: blue
{% endcomponentDemo %}

## Button Sizes

{% componentDemo "button" %}
variant: filled
size: xs
label: Extra Small
color: blue
{% endcomponentDemo %}

{% componentDemo "button" %}
variant: filled
size: sm
label: Small
color: blue
{% endcomponentDemo %}

{% componentDemo "button" %}
variant: filled
size: md
label: Medium
color: blue
{% endcomponentDemo %}

{% componentDemo "button" %}
variant: filled
size: lg
label: Large
color: blue
{% endcomponentDemo %}

{% componentDemo "button" %}
variant: filled
size: xl
label: Extra Large
color: blue
{% endcomponentDemo %}
```

## Contributing

Contributions are welcome! Please open an issue or pull request.

## License

MIT

## Credits

Created by the ClearCompany team as part of the ClearCo Design System.

---

For more information, visit the [ClearCompany Design System](https://design.clearcompany.com).
