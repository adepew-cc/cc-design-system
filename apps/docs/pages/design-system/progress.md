---
layout: layouts/base.njk
title: Progress
description: Progress indicator component for showing task completion status
permalink: /design-system/progress/
category: Feedback
componentType: progress
navOrder: 40
navLabel: Progress
tags:
  - component
  - feedback
  - progress
  - indicator
  - bar
  - loading
templateEngineOverride: njk, md
---

# Progress

Progress components display the completion status of tasks or processes. The ClearCo UI library provides a comprehensive Progress component with multiple variants, colors, and features.

## Basic Progress

{% componentDemo "progress" %}
value: 50
{% endcomponentDemo %}

## Progress with Label

{% componentDemo "progress" %}
value: 75
label: Upload Progress
{% endcomponentDemo %}

## Progress Variants

### Bar Progress (Default)

{% componentDemo "progress" %}
variant: bar
value: 60
label: Download Progress
{% endcomponentDemo %}

### Ring Progress

{% componentDemo "progress" %}
variant: ring
value: 80
size: 120
{% endcomponentDemo %}

### Circle Progress

{% componentDemo "progress" %}
variant: circle
value: 45
size: 100
{% endcomponentDemo %}

## Progress Colors

### Blue

{% componentDemo "progress" %}
value: 65
color: blue
label: Blue Progress
{% endcomponentDemo %}

### Green

{% componentDemo "progress" %}
value: 80
color: green
label: Green Progress
{% endcomponentDemo %}

### Red

{% componentDemo "progress" %}
value: 30
color: red
label: Red Progress
{% endcomponentDemo %}

### Yellow

{% componentDemo "progress" %}
value: 50
color: yellow
label: Yellow Progress
{% endcomponentDemo %}

## Progress with Percentage

{% componentDemo "progress" %}
value: 67
showPercentage: true
label: Download
{% endcomponentDemo %}

## Progress Sizes

### Extra Small

{% componentDemo "progress" %}
value: 50
size: xs
label: Extra Small
{% endcomponentDemo %}

### Small

{% componentDemo "progress" %}
value: 50
size: sm
label: Small
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "progress" %}
value: 50
size: md
label: Medium
{% endcomponentDemo %}

### Large

{% componentDemo "progress" %}
value: 50
size: lg
label: Large
{% endcomponentDemo %}

### Extra Large

{% componentDemo "progress" %}
value: 50
size: xl
label: Extra Large
{% endcomponentDemo %}

## Indeterminate Progress

{% componentDemo "progress" %}
indeterminate: true
label: Loading...
color: blue
{% endcomponentDemo %}

## Striped Progress

{% componentDemo "progress" %}
value: 75
striped: true
label: Striped Progress
color: blue
{% endcomponentDemo %}

### Animated Stripes

{% componentDemo "progress" %}
value: 60
striped: true
animated: true
label: Animated Stripes
color: green
{% endcomponentDemo %}

## Progress States

### Success State

{% componentDemo "progress" %}
value: 100
color: green
label: Complete
showPercentage: true
{% endcomponentDemo %}

### Error State

{% componentDemo "progress" %}
value: 45
color: red
label: Failed - Retrying
showPercentage: true
{% endcomponentDemo %}

### Warning State

{% componentDemo "progress" %}
value: 85
color: yellow
label: Almost Full
showPercentage: true
{% endcomponentDemo %}

## Ring Progress with Label

{% componentDemo "progress" %}
variant: ring
value: 75
size: 150
label: 75%
showLabel: true
color: blue
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive progress demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "progress" %}
value: 75
label: Upload Progress
showPercentage: true
color: blue
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: bar, ring, circle
- `value`: 0-100 (progress percentage)
- `label`: Progress label text
- `color`: blue, green, red, yellow, gray
- `size`: xs, sm, md, lg, xl (for bars), or number (for rings/circles)
- `showPercentage`: true/false (show percentage text)
- `showLabel`: true/false (show label in center for ring/circle)
- `indeterminate`: true/false (show loading animation)
- `striped`: true/false (show striped pattern)
- `animated`: true/false (animate stripes)
