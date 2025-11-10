---
layout: "layouts/base.njk"
title: "Iconography"
description: "Icon system, usage guidelines, and comprehensive icon library powered by Tabler Icons."
permalink: "/brand-guidelines/iconography/"
---

<div style="max-width: 1200px;">

# Iconography

Our icon system is built on [Tabler Icons](https://tabler.io/icons), a comprehensive open-source library of 4,900+ icons designed for consistency, clarity, and accessibility.

<p class="lead">Icons are visual symbols that help users navigate interfaces, understand actions, and recognize patterns quickly. Our iconography system ensures consistency across all ClearCompany products.</p>

## Icon Library

Browse, search, and copy icons from our library. By default, we show **604 curated icons** across 8 categories, but you can toggle to explore all **4,900+ Tabler icons**. The icon browser features intelligent fuzzy search with typo tolerance and semantic matching.

**Toggle Modes:**
- **⭐ Curated**: Hand-picked 604 icons with detailed metadata, tags, and descriptions
- **🔍 All Icons**: Explore the complete Tabler icon library (4,900+ icons) with auto-categorization

<is-land on:visible>
  <div id="icon-browser-root" class="component-demo">
    <div style="padding: 2rem; text-align: center; color: #666;">
      Loading icon browser...
    </div>
  </div>
  <script type="module">{% raw %}
    const el = document.getElementById('icon-browser-root');
    import('/js/islands/icon-browser.js').then(module => {
      const hydrateFunction = module.default || module.hydrateIconBrowser;
      if (hydrateFunction) {
        hydrateFunction(el, {});
      } else {
        console.error('No hydration function found in icon-browser module');
        el.innerHTML = '<div style="padding: 2rem; text-align: center; color: #c92a2a;">Failed to load icon browser.</div>';
      }
    }).catch(err => {
      console.error('Failed to load icon browser island:', err);
      el.innerHTML = '<div style="padding: 2rem; text-align: center; color: #c92a2a;">Failed to load icon browser. Error: ' + err.message + '</div>';
    });
  {% endraw %}</script>
</is-land>

### Search Features

The icon browser includes powerful search capabilities that adapt based on the mode:

**Curated Mode (⭐):**
- **Fuzzy Search**: Handles typos and partial matches (e.g., "arw" finds arrows, "emal" finds mail)
- **Semantic Search**: Search by meaning (e.g., "email" finds IconMail, "success" finds check icons)
- **Tag-Based Search**: Find icons by their purpose (e.g., "dashboard", "error", "upload")
- **Category Filtering**: Browse by Navigation, Actions, Communication, Status, Files, Interface, Development, or Business
- **Smart Matching**: Icons show badges indicating what matched (tag, alias, or description)

**All Icons Mode (🔍):**
- **Name-Based Search**: Search across all 4,900+ icon names
- **Auto-Categorization**: Icons automatically grouped into categories (Brands, Arrows, Charts, Devices, Files, Communication, Users, Social, Settings, Shapes, Status, Other)
- **Instant Results**: Search and filter work seamlessly across the entire library
- **Quick Access**: Find any Tabler icon without manual curation

## Icon System Overview

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: var(--mantine-spacing-lg); margin: var(--mantine-spacing-xl) 0;">
  <div style="padding: var(--mantine-spacing-lg); border: 1px solid var(--mantine-color-default-border); border-radius: var(--mantine-radius-md);">
    <h3 style="margin-top: 0;">4,900+ Icons</h3>
    <p style="color: var(--mantine-color-gray-7); margin-bottom: 0;">Complete coverage for all use cases from navigation to business workflows</p>
  </div>

  <div style="padding: var(--mantine-spacing-lg); border: 1px solid var(--mantine-color-default-border); border-radius: var(--mantine-radius-md);">
    <h3 style="margin-top: 0;">Consistent Design</h3>
    <p style="color: var(--mantine-color-gray-7); margin-bottom: 0;">2px stroke width, 24x24px default size, and rounded corners throughout</p>
  </div>

  <div style="padding: var(--mantine-spacing-lg); border: 1px solid var(--mantine-color-default-border); border-radius: var(--mantine-radius-md);">
    <h3 style="margin-top: 0;">Fully Accessible</h3>
    <p style="color: var(--mantine-color-gray-7); margin-bottom: 0;">Optimized for WCAG 2.1 Level AA with proper ARIA labels</p>
  </div>
</div>

## Size Standards

Icons should be used at standardized sizes to maintain visual consistency.

<div style="display: flex; gap: var(--mantine-spacing-xl); align-items: center; padding: var(--mantine-spacing-xl); background: var(--mantine-color-gray-0); border-radius: var(--mantine-radius-md); margin: var(--mantine-spacing-xl) 0;">
  <div style="text-align: center;">
    <div style="font-size: var(--mantine-font-size-sm); font-weight: 600; margin-bottom: var(--mantine-spacing-xs); color: var(--mantine-color-gray-7);">16px</div>
    <div style="color: var(--mantine-color-gray-9);">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"></path></svg>
    </div>
    <div style="font-size: var(--mantine-font-size-xs); color: var(--mantine-color-gray-6); margin-top: var(--mantine-spacing-xs);">Dense UI</div>
  </div>

  <div style="text-align: center;">
    <div style="font-size: var(--mantine-font-size-sm); font-weight: 600; margin-bottom: var(--mantine-spacing-xs); color: var(--mantine-color-gray-7);">20px</div>
    <div style="color: var(--mantine-color-gray-9);">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"></path></svg>
    </div>
    <div style="font-size: var(--mantine-font-size-xs); color: var(--mantine-color-gray-6); margin-top: var(--mantine-spacing-xs);">Compact</div>
  </div>

  <div style="text-align: center;">
    <div style="font-size: var(--mantine-font-size-sm); font-weight: 600; margin-bottom: var(--mantine-spacing-xs); color: var(--mantine-color-blue-6);">24px</div>
    <div style="color: var(--mantine-color-blue-6);">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"></path></svg>
    </div>
    <div style="font-size: var(--mantine-font-size-xs); color: var(--mantine-color-gray-6); margin-top: var(--mantine-spacing-xs);">Default</div>
  </div>

  <div style="text-align: center;">
    <div style="font-size: var(--mantine-font-size-sm); font-weight: 600; margin-bottom: var(--mantine-spacing-xs); color: var(--mantine-color-gray-7);">32px</div>
    <div style="color: var(--mantine-color-gray-9);">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"></path></svg>
    </div>
    <div style="font-size: var(--mantine-font-size-xs); color: var(--mantine-color-gray-6); margin-top: var(--mantine-spacing-xs);">Touch Targets</div>
  </div>

  <div style="text-align: center;">
    <div style="font-size: var(--mantine-font-size-sm); font-weight: 600; margin-bottom: var(--mantine-spacing-xs); color: var(--mantine-color-gray-7);">48px</div>
    <div style="color: var(--mantine-color-gray-9);">
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"></path></svg>
    </div>
    <div style="font-size: var(--mantine-font-size-xs); color: var(--mantine-color-gray-6); margin-top: var(--mantine-spacing-xs);">Hero/Empty States</div>
  </div>
</div>

## Color Usage

Icons inherit color from their parent element by default. Use semantic colors for status and meaning.

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--mantine-spacing-md); margin: var(--mantine-spacing-xl) 0;">
  <div style="padding: var(--mantine-spacing-md); border: 1px solid var(--mantine-color-default-border); border-radius: var(--mantine-radius-sm); text-align: center;">
    <div style="color: var(--mantine-color-gray-9); margin-bottom: var(--mantine-spacing-sm);">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10 -10 10s-10 -4.477 -10 -10s4.477 -10 10 -10"></path><path d="M9 12l2 2l4 -4"></path></svg>
    </div>
    <div style="font-size: var(--mantine-font-size-sm); color: var(--mantine-color-gray-7);">Default (Gray)</div>
  </div>

  <div style="padding: var(--mantine-spacing-md); border: 1px solid var(--mantine-color-default-border); border-radius: var(--mantine-radius-sm); text-align: center;">
    <div style="color: var(--mantine-color-blue-6); margin-bottom: var(--mantine-spacing-sm);">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10 -10 10s-10 -4.477 -10 -10s4.477 -10 10 -10"></path><path d="M12 7v5l3 3"></path></svg>
    </div>
    <div style="font-size: var(--mantine-font-size-sm); color: var(--mantine-color-gray-7);">Primary (Blue)</div>
  </div>

  <div style="padding: var(--mantine-spacing-md); border: 1px solid var(--mantine-color-default-border); border-radius: var(--mantine-radius-sm); text-align: center;">
    <div style="color: var(--mantine-color-green-6); margin-bottom: var(--mantine-spacing-sm);">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10 -10 10s-10 -4.477 -10 -10s4.477 -10 10 -10"></path><path d="M9 12l2 2l4 -4"></path></svg>
    </div>
    <div style="font-size: var(--mantine-font-size-sm); color: var(--mantine-color-gray-7);">Success (Green)</div>
  </div>

  <div style="padding: var(--mantine-spacing-md); border: 1px solid var(--mantine-color-default-border); border-radius: var(--mantine-radius-sm); text-align: center;">
    <div style="color: var(--mantine-color-yellow-6); margin-bottom: var(--mantine-spacing-sm);">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10 -10 10s-10 -4.477 -10 -10s4.477 -10 10 -10"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>
    </div>
    <div style="font-size: var(--mantine-font-size-sm); color: var(--mantine-color-gray-7);">Warning (Yellow)</div>
  </div>

  <div style="padding: var(--mantine-spacing-md); border: 1px solid var(--mantine-color-default-border); border-radius: var(--mantine-radius-sm); text-align: center;">
    <div style="color: var(--mantine-color-red-6); margin-bottom: var(--mantine-spacing-sm);">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10 -10 10s-10 -4.477 -10 -10s4.477 -10 10 -10"></path><path d="M10 10l4 4m0 -4l-4 4"></path></svg>
    </div>
    <div style="font-size: var(--mantine-font-size-sm); color: var(--mantine-color-gray-7);">Error (Red)</div>
  </div>
</div>

## Usage Guidelines

### Do's

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--mantine-spacing-lg); margin: var(--mantine-spacing-xl) 0;">
  <div style="padding: var(--mantine-spacing-lg); background: var(--mantine-color-green-0); border-left: 4px solid var(--mantine-color-green-6); border-radius: var(--mantine-radius-sm);">
    <ul style="margin: 0; padding-left: var(--mantine-spacing-lg);">
      <li>Use standard sizes (16, 20, 24, 32, 48px)</li>
      <li>Maintain 2px stroke width for consistency</li>
      <li>Use semantic colors for status and meaning</li>
      <li>Ensure 44x44px minimum touch target for interactive icons</li>
      <li>Add descriptive ARIA labels for screen readers</li>
      <li>Test icon clarity at intended display size</li>
    </ul>
  </div>

  <div style="padding: var(--mantine-spacing-lg); background: var(--mantine-color-red-0); border-left: 4px solid var(--mantine-color-red-6); border-radius: var(--mantine-radius-sm);">
    <h4 style="margin-top: 0;">Don'ts</h4>
    <ul style="margin: 0; padding-left: var(--mantine-spacing-lg);">
      <li>Don't use custom icon sizes between standards</li>
      <li>Don't modify icon stroke width</li>
      <li>Don't rotate or skew icons arbitrarily</li>
      <li>Don't use icons smaller than 16px</li>
      <li>Don't rely solely on color to convey meaning</li>
      <li>Don't mix icon styles from different libraries</li>
    </ul>
  </div>
</div>

## Code Examples

### React/TSX Usage

{% raw %}
```tsx
// Import individual icons
import { IconHome, IconUser, IconSettings } from '@clearcompany/clearco-ui/icons';

function MyComponent() {
  return (
    <div>
      <IconHome size=&#123;24&#125; stroke=&#123;2&#125; />
      <IconUser size=&#123;20&#125; stroke=&#123;2&#125; color="var(--mantine-color-blue-6)" />
      <IconSettings size=&#123;24&#125; stroke=&#123;2&#125; />
    </div>
  );
}
```
{% endraw %}

### Using TablerIcons Namespace

{% raw %}
```tsx
// Import the namespace for multiple icons
import { TablerIcons } from '@clearcompany/clearco-ui/icons';

function Navigation() {
  return (
    <nav>
      <TablerIcons.IconHome size=&#123;24&#125; />
      <TablerIcons.IconUser size=&#123;24&#125; />
      <TablerIcons.IconSettings size=&#123;24&#125; />
    </nav>
  );
}
```
{% endraw %}

### Icon Buttons

{% raw %}
```tsx
import { IconEdit, IconTrash } from '@clearcompany/clearco-ui/icons';
import { ActionIcon } from '@clearcompany/clearco-ui';

function IconButtons() {
  return (
    <div style=&#123;&#123; display: 'flex', gap: '8px' &#125;&#125;>
      <ActionIcon variant="light" color="blue">
        <IconEdit size=&#123;16&#125; />
      </ActionIcon>
      <ActionIcon variant="light" color="red">
        <IconTrash size=&#123;16&#125; />
      </ActionIcon>
    </div>
  );
}
```
{% endraw %}

## Accessibility

Icons must be accessible to all users, including those using screen readers.

### Decorative Icons

For decorative icons that don't convey meaning:

{% raw %}
```tsx
<IconHome aria-hidden="true" />
```
{% endraw %}

### Semantic Icons

For icons that convey meaning, add descriptive labels:

{% raw %}
```tsx
<button aria-label="Go to home page">
  <IconHome />
</button>

// Or with visible text
<button>
  <IconHome aria-hidden="true" />
  <span>Home</span>
</button>
```
{% endraw %}

## Resources

<div style="margin-top: var(--mantine-spacing-xl);">
  <ui-button variant="light" component="a" href="https://tabler.io/icons" target="_blank" rel="noopener">
    Browse Full Tabler Icons Library
  </ui-button>
  <ui-button variant="light" component="a" href="/design-system/components" style="margin-left: var(--mantine-spacing-sm);">
    View Component Library
  </ui-button>
</div>

</div>
