---
layout: layouts/base.njk
title: Popover
description: Popover component for displaying rich content in an overlay
permalink: /design-system/popover/
category: Overlay
componentType: popover
navOrder: 40
navLabel: Popover
tags:
  - component
  - overlay
  - popover
  - popup
  - dropdown
  - menu
templateEngineOverride: njk, md
---

# Popover

Popover components display rich content in a floating overlay. The ClearCo UI library provides a comprehensive Popover component with multiple positions, triggers, and features.

## Basic Popover

{% componentDemo "popover" %}
trigger: Click me
title: Popover Title
content: This is a basic popover with a title and content.
{% endcomponentDemo %}

## Popover Positions

### Top (Default)

{% componentDemo "popover" %}
trigger: Top
title: Top Popover
content: This popover appears above the trigger
position: top
{% endcomponentDemo %}

### Bottom

{% componentDemo "popover" %}
trigger: Bottom
title: Bottom Popover
content: This popover appears below the trigger
position: bottom
{% endcomponentDemo %}

### Left

{% componentDemo "popover" %}
trigger: Left
title: Left Popover
content: This popover appears on the left
position: left
{% endcomponentDemo %}

### Right

{% componentDemo "popover" %}
trigger: Right
title: Right Popover
content: This popover appears on the right
position: right
{% endcomponentDemo %}

## Popover Without Title

{% componentDemo "popover" %}
trigger: No Title
content: This popover has content but no title.
{% endcomponentDemo %}

## Popover with Arrow

{% componentDemo "popover" %}
trigger: With Arrow
title: Arrow Popover
content: This popover has an arrow pointer
withArrow: true
{% endcomponentDemo %}

## Popover Triggers

### Click (Default)

{% componentDemo "popover" %}
trigger: Click Trigger
title: Click Popover
content: Click the button to toggle this popover
triggerType: click
{% endcomponentDemo %}

### Hover

{% componentDemo "popover" %}
trigger: Hover Trigger
title: Hover Popover
content: Hover over the button to show this popover
triggerType: hover
{% endcomponentDemo %}

### Focus

{% componentDemo "popover" %}
trigger: Focus Trigger
title: Focus Popover
content: Focus the button to show this popover
triggerType: focus
{% endcomponentDemo %}

## Popover with Actions

{% componentDemo "popover" %}
trigger: Open Menu
title: User Menu
content: Choose an action from the menu below
withActions: true
actions: ["Profile", "Settings", "Logout"]
{% endcomponentDemo %}

## Popover Sizes

### Small

{% componentDemo "popover" %}
trigger: Small
title: Small Popover
content: This is a small popover
size: sm
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "popover" %}
trigger: Medium
title: Medium Popover
content: This is a medium popover (default size)
size: md
{% endcomponentDemo %}

### Large

{% componentDemo "popover" %}
trigger: Large
title: Large Popover
content: This is a large popover with more space for content
size: lg
{% endcomponentDemo %}

## Popover with Custom Width

{% componentDemo "popover" %}
trigger: Custom Width
title: Wide Popover
content: This popover has a custom width of 400 pixels
width: 400
{% endcomponentDemo %}

## Popover with Form

{% componentDemo "popover" %}
trigger: Edit Profile
title: Quick Edit
content: Update your profile information
withForm: true
withActions: true
actions: ["Save", "Cancel"]
{% endcomponentDemo %}

## Popover with Close Button

{% componentDemo "popover" %}
trigger: Open
title: Closable Popover
content: This popover has a close button in the header
withCloseButton: true
{% endcomponentDemo %}

## Popover Colors

### Default

{% componentDemo "popover" %}
trigger: Default
title: Default Popover
content: Standard white background
color: default
{% endcomponentDemo %}

### Blue

{% componentDemo "popover" %}
trigger: Blue
title: Blue Popover
content: Blue color scheme
color: blue
{% endcomponentDemo %}

### Green

{% componentDemo "popover" %}
trigger: Green
title: Green Popover
content: Green color scheme
color: green
{% endcomponentDemo %}

### Red

{% componentDemo "popover" %}
trigger: Red
title: Red Popover
content: Red color scheme for warnings
color: red
{% endcomponentDemo %}

## Controlled Popover

### Always Open

{% componentDemo "popover" %}
trigger: Always Open
title: Controlled Popover
content: This popover is always visible
controlled: true
opened: true
{% endcomponentDemo %}

## Popover with Offset

{% componentDemo "popover" %}
trigger: With Offset
title: Offset Popover
content: This popover has custom offset from the trigger
offset: 20
withArrow: true
{% endcomponentDemo %}

## Popover with Rich Content

{% componentDemo "popover" %}
trigger: Rich Content
title: Product Information
content: This popover can contain rich content including lists, images, and formatted text.
withImage: true
imageUrl: /images/product-placeholder.jpg
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive popover demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "popover" %}
trigger: Click me
title: Popover Title
content: Popover content goes here
withArrow: true
position: top
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `trigger`: Button or trigger text
- `title`: Popover title (optional)
- `content`: Popover content text
- `position`: top, bottom, left, right, top-start, top-end, bottom-start, bottom-end
- `triggerType`: click, hover, focus
- `size`: sm, md, lg
- `width`: Custom width in pixels
- `color`: default, blue, green, red, yellow
- `withArrow`: true/false (show arrow pointer)
- `withCloseButton`: true/false (show close button)
- `withActions`: true/false (show action buttons)
- `actions`: Array of action button labels
- `withForm`: true/false (include form elements)
- `withImage`: true/false (include image)
- `imageUrl`: Image URL
- `offset`: Distance from trigger in pixels
- `controlled`: true/false (controlled state)
- `opened`: true/false (initial open state, requires controlled)
