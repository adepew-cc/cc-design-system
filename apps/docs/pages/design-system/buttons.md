---
layout: layouts/base.njk
title: Buttons
description: Interactive button components from the ClearCo UI design system
permalink: /design-system/buttons/
category: Form
componentType: button
navOrder: 10
navLabel: Buttons
tags:
  - component
  - form
  - button
  - interactive
  - clickable
  - cta
templateEngineOverride: njk, md
---

# Buttons

Buttons are interactive elements that trigger actions when clicked. The ClearCo UI library provides a comprehensive Button component with multiple variants, sizes, and states.

## Primary Button

The default filled variant for primary actions:

{% componentDemo "button" %}
variant: filled
size: md
label: Primary Button
color: blue
{% endcomponentDemo %}

## Button Variants

### Outline Button

{% componentDemo "button" %}
variant: outline
size: md
label: Outline Button
color: blue
{% endcomponentDemo %}

### Subtle Button

{% componentDemo "button" %}
variant: subtle
size: md
label: Subtle Button
color: blue
{% endcomponentDemo %}

### Light Button

{% componentDemo "button" %}
variant: light
size: md
label: Light Button
color: blue
{% endcomponentDemo %}

## Button Sizes

### Extra Small

{% componentDemo "button" %}
variant: filled
size: xs
label: Extra Small
color: blue
{% endcomponentDemo %}

### Small

{% componentDemo "button" %}
variant: filled
size: sm
label: Small Button
color: blue
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "button" %}
variant: filled
size: md
label: Medium Button
color: blue
{% endcomponentDemo %}

### Large

{% componentDemo "button" %}
variant: filled
size: lg
label: Large Button
color: blue
{% endcomponentDemo %}

### Extra Large

{% componentDemo "button" %}
variant: filled
size: xl
label: Extra Large
color: blue
{% endcomponentDemo %}

## Button Colors

{% componentDemo "button" %}
variant: filled
size: md
label: Blue Button
color: blue
{% endcomponentDemo %}

{% componentDemo "button" %}
variant: filled
size: md
label: Green Button
color: green
{% endcomponentDemo %}

{% componentDemo "button" %}
variant: filled
size: md
label: Red Button
color: red
{% endcomponentDemo %}

{% componentDemo "button" %}
variant: filled
size: md
label: Yellow Button
color: yellow
{% endcomponentDemo %}

## Button States

### Disabled Button

{% componentDemo "button" %}
variant: filled
size: md
label: Disabled Button
color: blue
disabled: true
{% endcomponentDemo %}

### Loading Button

{% componentDemo "button" %}
variant: filled
size: md
label: Loading...
color: blue
loading: true
{% endcomponentDemo %}

## Full Width Button

{% componentDemo "button" %}
variant: filled
size: md
label: Full Width Button
color: blue
fullWidth: true
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive button demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "button" %}
variant: filled
size: md
label: Click Me!
color: blue
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: filled, outline, subtle, light, white, default, transparent
- `size`: xs, sm, md, lg, xl, compact-xs, compact-sm, compact-md, compact-lg, compact-xl
- `label`: Button text
- `color`: blue, green, red, yellow, gray, etc.
- `disabled`: true/false
- `loading`: true/false
- `fullWidth`: true/false
