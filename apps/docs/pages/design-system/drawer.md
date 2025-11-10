---
layout: layouts/base.njk
title: Drawer
description: Drawer component for slide-out panels
permalink: /design-system/drawer/
category: Overlay
componentType: drawer
navOrder: 20
navLabel: Drawer
tags:
  - component
  - overlay
  - drawer
  - sidebar
  - panel
  - slide-out
templateEngineOverride: njk, md
---

# Drawer

Drawer components are slide-out panels that display content from the edge of the screen. The ClearCo UI library provides a comprehensive Drawer component with multiple positions, sizes, and features.

## Basic Drawer

{% componentDemo "drawer" %}
title: Basic Drawer
content: This is a basic drawer that slides in from the right.
trigger: Open Drawer
{% endcomponentDemo %}

## Drawer Positions

### Right (Default)

{% componentDemo "drawer" %}
position: right
title: Right Drawer
content: This drawer slides in from the right side.
trigger: Right
{% endcomponentDemo %}

### Left

{% componentDemo "drawer" %}
position: left
title: Left Drawer
content: This drawer slides in from the left side.
trigger: Left
{% endcomponentDemo %}

### Top

{% componentDemo "drawer" %}
position: top
title: Top Drawer
content: This drawer slides in from the top.
trigger: Top
{% endcomponentDemo %}

### Bottom

{% componentDemo "drawer" %}
position: bottom
title: Bottom Drawer
content: This drawer slides in from the bottom.
trigger: Bottom
{% endcomponentDemo %}

## Drawer Sizes

### Extra Small

{% componentDemo "drawer" %}
size: xs
title: XS Drawer
content: This is an extra small drawer.
trigger: XS Drawer
{% endcomponentDemo %}

### Small

{% componentDemo "drawer" %}
size: sm
title: Small Drawer
content: This is a small drawer.
trigger: Small Drawer
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "drawer" %}
size: md
title: Medium Drawer
content: This is a medium drawer (default size).
trigger: Medium Drawer
{% endcomponentDemo %}

### Large

{% componentDemo "drawer" %}
size: lg
title: Large Drawer
content: This is a large drawer with more space.
trigger: Large Drawer
{% endcomponentDemo %}

### Extra Large

{% componentDemo "drawer" %}
size: xl
title: XL Drawer
content: This is an extra large drawer.
trigger: XL Drawer
{% endcomponentDemo %}

### Full

{% componentDemo "drawer" %}
size: full
title: Full Drawer
content: This drawer takes up the full width/height.
trigger: Full Drawer
{% endcomponentDemo %}

## Drawer with Footer

{% componentDemo "drawer" %}
title: Navigation Menu
content: Choose your destination from the menu.
trigger: Open Menu
withFooter: true
primaryAction: Go
secondaryAction: Cancel
{% endcomponentDemo %}

## Drawer Without Overlay

{% componentDemo "drawer" %}
title: No Overlay
content: This drawer appears without a dark overlay.
trigger: Open Drawer
withOverlay: false
{% endcomponentDemo %}

## Drawer Without Close Button

{% componentDemo "drawer" %}
title: Settings
content: Drawer without close button - use footer to close.
trigger: Open Settings
withCloseButton: false
withFooter: true
primaryAction: Save
secondaryAction: Cancel
{% endcomponentDemo %}

## Drawer with Scrollable Content

{% componentDemo "drawer" %}
title: Long Content
content: This drawer has a lot of content that requires scrolling. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
trigger: Open Drawer
scrollable: true
{% endcomponentDemo %}

## Drawer with Custom Width/Height

### Custom Width (Right/Left)

{% componentDemo "drawer" %}
position: right
title: Custom Width
content: This drawer has a custom width of 500px.
trigger: Open Drawer
width: 500
{% endcomponentDemo %}

### Custom Height (Top/Bottom)

{% componentDemo "drawer" %}
position: bottom
title: Custom Height
content: This drawer has a custom height of 400px.
trigger: Open Drawer
height: 400
{% endcomponentDemo %}

## Drawer Close Behavior

### Close on Click Outside (Default)

{% componentDemo "drawer" %}
title: Click Outside
content: Click outside to close this drawer.
trigger: Open Drawer
closeOnClickOutside: true
{% endcomponentDemo %}

### Cannot Close Outside

{% componentDemo "drawer" %}
title: Cannot Close Outside
content: Use the close button or footer to close.
trigger: Open Drawer
closeOnClickOutside: false
withFooter: true
primaryAction: Close
{% endcomponentDemo %}

## Drawer with Loading State

{% componentDemo "drawer" %}
title: Loading Data
content: Please wait while we load your data...
trigger: Open Drawer
loading: true
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive drawer demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "drawer" %}
position: right
title: Menu
content: Navigation menu content
trigger: Open Menu
size: md
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `position`: right, left, top, bottom
- `title`: Drawer title text
- `content`: Drawer body content
- `trigger`: Button text to open drawer
- `size`: xs, sm, md, lg, xl, full
- `width`: Custom width in pixels (for left/right)
- `height`: Custom height in pixels (for top/bottom)
- `withCloseButton`: true/false (show close button)
- `withOverlay`: true/false (show dark overlay)
- `withFooter`: true/false (show footer)
- `primaryAction`: Primary action button text
- `secondaryAction`: Secondary action button text
- `scrollable`: true/false (make content scrollable)
- `closeOnClickOutside`: true/false (close when clicking outside)
- `loading`: true/false (show loading state)
