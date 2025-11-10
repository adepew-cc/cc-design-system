---
layout: layouts/base.njk
title: Loader
description: Loading spinner component for indicating active processing
permalink: /design-system/loader/
category: Feedback
componentType: loader
navOrder: 50
navLabel: Loader
tags:
  - component
  - feedback
  - loader
  - spinner
  - loading
  - indicator
templateEngineOverride: njk, md
---

# Loader

Loader components display animated spinners to indicate active processing or loading states. The ClearCo UI library provides a comprehensive Loader component with multiple variants, colors, and sizes.

## Basic Loader

{% componentDemo "loader" %}
{% endcomponentDemo %}

## Loader Variants

### Spinner (Default)

{% componentDemo "loader" %}
variant: spinner
{% endcomponentDemo %}

### Dots

{% componentDemo "loader" %}
variant: dots
{% endcomponentDemo %}

### Bars

{% componentDemo "loader" %}
variant: bars
{% endcomponentDemo %}

### Oval

{% componentDemo "loader" %}
variant: oval
{% endcomponentDemo %}

### Ring

{% componentDemo "loader" %}
variant: ring
{% endcomponentDemo %}

## Loader Colors

### Blue

{% componentDemo "loader" %}
color: blue
size: lg
{% endcomponentDemo %}

### Green

{% componentDemo "loader" %}
color: green
size: lg
{% endcomponentDemo %}

### Red

{% componentDemo "loader" %}
color: red
size: lg
{% endcomponentDemo %}

### Yellow

{% componentDemo "loader" %}
color: yellow
size: lg
{% endcomponentDemo %}

### Gray

{% componentDemo "loader" %}
color: gray
size: lg
{% endcomponentDemo %}

## Loader Sizes

### Extra Small

{% componentDemo "loader" %}
size: xs
color: blue
{% endcomponentDemo %}

### Small

{% componentDemo "loader" %}
size: sm
color: blue
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "loader" %}
size: md
color: blue
{% endcomponentDemo %}

### Large

{% componentDemo "loader" %}
size: lg
color: blue
{% endcomponentDemo %}

### Extra Large

{% componentDemo "loader" %}
size: xl
color: blue
{% endcomponentDemo %}

## Loader with Label

{% componentDemo "loader" %}
size: lg
color: blue
label: Loading...
{% endcomponentDemo %}

{% componentDemo "loader" %}
variant: dots
size: md
color: green
label: Please wait
{% endcomponentDemo %}

## Loader Positions

### Inline Loader

{% componentDemo "loader" %}
size: sm
color: blue
inline: true
{% endcomponentDemo %}

### Centered Loader

{% componentDemo "loader" %}
size: lg
color: blue
centered: true
label: Loading content...
{% endcomponentDemo %}

## Overlay Loader

{% componentDemo "loader" %}
size: xl
color: blue
overlay: true
label: Processing your request...
{% endcomponentDemo %}

## Custom Speed Loader

### Slow

{% componentDemo "loader" %}
variant: spinner
size: lg
color: blue
speed: slow
{% endcomponentDemo %}

### Normal (Default)

{% componentDemo "loader" %}
variant: spinner
size: lg
color: blue
speed: normal
{% endcomponentDemo %}

### Fast

{% componentDemo "loader" %}
variant: spinner
size: lg
color: blue
speed: fast
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive loader demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "loader" %}
variant: spinner
size: lg
color: blue
label: Loading...
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: spinner, dots, bars, oval, ring
- `size`: xs, sm, md, lg, xl
- `color`: blue, green, red, yellow, gray
- `label`: Loading text to display
- `inline`: true/false (display inline)
- `centered`: true/false (center in container)
- `overlay`: true/false (show as overlay)
- `speed`: slow, normal, fast (animation speed)
