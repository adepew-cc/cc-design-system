---
layout: layouts/base.njk
title: Tooltip
description: Tooltip component for displaying helpful hints on hover
permalink: /design-system/tooltip/
category: Overlay
componentType: tooltip
navOrder: 30
navLabel: Tooltip
tags:
  - component
  - overlay
  - tooltip
  - hint
  - hover
  - popover
templateEngineOverride: njk, md
---

# Tooltip

Tooltip components display helpful hints when users hover over or focus on an element. The ClearCo UI library provides a comprehensive Tooltip component with multiple positions and features.

## Basic Tooltip

{% componentDemo "tooltip" %}
label: Hover me
content: This is a basic tooltip
{% endcomponentDemo %}

## Tooltip Positions

### Top (Default)

{% componentDemo "tooltip" %}
label: Top
content: Tooltip appears above
position: top
{% endcomponentDemo %}

### Bottom

{% componentDemo "tooltip" %}
label: Bottom
content: Tooltip appears below
position: bottom
{% endcomponentDemo %}

### Left

{% componentDemo "tooltip" %}
label: Left
content: Tooltip appears on the left
position: left
{% endcomponentDemo %}

### Right

{% componentDemo "tooltip" %}
label: Right
content: Tooltip appears on the right
position: right
{% endcomponentDemo %}

## Tooltip Position Alignment

### Top Start

{% componentDemo "tooltip" %}
label: Top Start
content: Aligned to the start (left)
position: top-start
{% endcomponentDemo %}

### Top End

{% componentDemo "tooltip" %}
label: Top End
content: Aligned to the end (right)
position: top-end
{% endcomponentDemo %}

### Bottom Start

{% componentDemo "tooltip" %}
label: Bottom Start
content: Aligned to the start (left)
position: bottom-start
{% endcomponentDemo %}

### Bottom End

{% componentDemo "tooltip" %}
label: Bottom End
content: Aligned to the end (right)
position: bottom-end
{% endcomponentDemo %}

## Tooltip with Arrow

{% componentDemo "tooltip" %}
label: With Arrow
content: This tooltip has an arrow pointer
withArrow: true
{% endcomponentDemo %}

## Tooltip Colors

### Dark (Default)

{% componentDemo "tooltip" %}
label: Dark
content: Dark tooltip (default)
color: dark
{% endcomponentDemo %}

### Light

{% componentDemo "tooltip" %}
label: Light
content: Light colored tooltip
color: light
{% endcomponentDemo %}

### Blue

{% componentDemo "tooltip" %}
label: Blue
content: Blue tooltip
color: blue
{% endcomponentDemo %}

### Green

{% componentDemo "tooltip" %}
label: Green
content: Green tooltip
color: green
{% endcomponentDemo %}

### Red

{% componentDemo "tooltip" %}
label: Red
content: Red tooltip for errors
color: red
{% endcomponentDemo %}

### Yellow

{% componentDemo "tooltip" %}
label: Yellow
content: Yellow tooltip for warnings
color: yellow
{% endcomponentDemo %}

## Tooltip with Delay

### Short Delay

{% componentDemo "tooltip" %}
label: Short Delay (100ms)
content: This tooltip appears quickly
openDelay: 100
{% endcomponentDemo %}

### Medium Delay (Default)

{% componentDemo "tooltip" %}
label: Medium Delay (500ms)
content: Default delay
openDelay: 500
{% endcomponentDemo %}

### Long Delay

{% componentDemo "tooltip" %}
label: Long Delay (1000ms)
content: This tooltip takes longer to appear
openDelay: 1000
{% endcomponentDemo %}

## Tooltip Width

### Auto Width (Default)

{% componentDemo "tooltip" %}
label: Auto Width
content: This tooltip adjusts to content width
{% endcomponentDemo %}

### Fixed Width

{% componentDemo "tooltip" %}
label: Fixed Width
content: This is a longer tooltip with fixed width that will wrap the text to multiple lines
width: 200
{% endcomponentDemo %}

### Max Width

{% componentDemo "tooltip" %}
label: Max Width
content: This tooltip has a maximum width limit and will wrap if content is too long
maxWidth: 150
{% endcomponentDemo %}

## Tooltip Trigger

### Hover (Default)

{% componentDemo "tooltip" %}
label: Hover Trigger
content: Appears on hover
trigger: hover
{% endcomponentDemo %}

### Click

{% componentDemo "tooltip" %}
label: Click Trigger
content: Click to show/hide
trigger: click
{% endcomponentDemo %}

### Focus

{% componentDemo "tooltip" %}
label: Focus Trigger
content: Focus this button to show tooltip
trigger: focus
{% endcomponentDemo %}

## Multiline Tooltip

{% componentDemo "tooltip" %}
label: Multiline
content: This is a multiline tooltip.\nIt supports line breaks\nand multiple lines of text.
multiline: true
width: 200
{% endcomponentDemo %}

## Tooltip with Icon

{% componentDemo "tooltip" %}
label: Help
content: Click the help icon for more information
icon: help
withArrow: true
{% endcomponentDemo %}

## Disabled Tooltip

{% componentDemo "tooltip" %}
label: Disabled Button
content: This tooltip won't show
disabled: true
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive tooltip demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "tooltip" %}
label: Hover me
content: Helpful tooltip text
position: top
withArrow: true
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `label`: Button or trigger text
- `content`: Tooltip content text
- `position`: top, bottom, left, right, top-start, top-end, bottom-start, bottom-end, left-start, left-end, right-start, right-end
- `color`: dark, light, blue, green, red, yellow
- `withArrow`: true/false (show arrow pointer)
- `width`: Fixed width in pixels
- `maxWidth`: Maximum width in pixels
- `openDelay`: Delay in milliseconds before showing
- `closeDelay`: Delay in milliseconds before hiding
- `trigger`: hover, click, focus
- `multiline`: true/false (enable multiline support)
- `icon`: Icon name to show
- `disabled`: true/false (disable tooltip)
