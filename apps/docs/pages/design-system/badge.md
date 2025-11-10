---
layout: layouts/base.njk
title: Badge
description: Badge component for labeling and categorizing content
permalink: /design-system/badge/
category: Feedback
componentType: badge
navOrder: 30
navLabel: Badge
tags:
  - component
  - feedback
  - badge
  - label
  - tag
  - status
templateEngineOverride: njk, md
---

# Badge

Badge components display small labels, tags, or status indicators. The ClearCo UI library provides a comprehensive Badge component with multiple variants, colors, and sizes.

## Badge Variants

### Filled Badge (Default)

{% componentDemo "badge" %}
variant: filled
label: New
color: blue
{% endcomponentDemo %}

### Light Badge

{% componentDemo "badge" %}
variant: light
label: Featured
color: blue
{% endcomponentDemo %}

### Outline Badge

{% componentDemo "badge" %}
variant: outline
label: Beta
color: blue
{% endcomponentDemo %}

### Dot Badge

{% componentDemo "badge" %}
variant: dot
label: Active
color: green
{% endcomponentDemo %}

## Badge Colors

{% componentDemo "badge" %}
variant: filled
label: Blue Badge
color: blue
{% endcomponentDemo %}

{% componentDemo "badge" %}
variant: filled
label: Green Badge
color: green
{% endcomponentDemo %}

{% componentDemo "badge" %}
variant: filled
label: Red Badge
color: red
{% endcomponentDemo %}

{% componentDemo "badge" %}
variant: filled
label: Yellow Badge
color: yellow
{% endcomponentDemo %}

{% componentDemo "badge" %}
variant: filled
label: Gray Badge
color: gray
{% endcomponentDemo %}

## Badge Sizes

### Extra Small

{% componentDemo "badge" %}
variant: filled
label: XS Badge
size: xs
color: blue
{% endcomponentDemo %}

### Small

{% componentDemo "badge" %}
variant: filled
label: Small Badge
size: sm
color: blue
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "badge" %}
variant: filled
label: Medium Badge
size: md
color: blue
{% endcomponentDemo %}

### Large

{% componentDemo "badge" %}
variant: filled
label: Large Badge
size: lg
color: blue
{% endcomponentDemo %}

### Extra Large

{% componentDemo "badge" %}
variant: filled
label: XL Badge
size: xl
color: blue
{% endcomponentDemo %}

## Status Badges

### Active

{% componentDemo "badge" %}
variant: dot
label: Active
color: green
{% endcomponentDemo %}

### Pending

{% componentDemo "badge" %}
variant: dot
label: Pending
color: yellow
{% endcomponentDemo %}

### Inactive

{% componentDemo "badge" %}
variant: dot
label: Inactive
color: gray
{% endcomponentDemo %}

### Error

{% componentDemo "badge" %}
variant: dot
label: Error
color: red
{% endcomponentDemo %}

## Badge with Icon

{% componentDemo "badge" %}
variant: filled
label: Premium
leftIcon: star
color: yellow
{% endcomponentDemo %}

{% componentDemo "badge" %}
variant: filled
label: Verified
leftIcon: check
color: blue
{% endcomponentDemo %}

## Closable Badge

{% componentDemo "badge" %}
variant: filled
label: Removable
color: blue
onClose: true
{% endcomponentDemo %}

## Pill Badge

{% componentDemo "badge" %}
variant: filled
label: Pill Badge
color: blue
radius: xl
{% endcomponentDemo %}

## Badge with Counter

{% componentDemo "badge" %}
variant: filled
label: 5
color: red
size: sm
{% endcomponentDemo %}

{% componentDemo "badge" %}
variant: filled
label: 99+
color: red
size: sm
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive badge demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "badge" %}
variant: filled
label: New Feature
color: blue
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: filled, light, outline, dot
- `label`: Badge text
- `color`: blue, green, red, yellow, gray, and more
- `size`: xs, sm, md, lg, xl
- `leftIcon`: Icon name to show on the left
- `rightIcon`: Icon name to show on the right
- `onClose`: true/false (show close button)
- `radius`: xs, sm, md, lg, xl (border radius)
