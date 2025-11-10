---
layout: layouts/base.njk
title: Modal
description: Modal dialog component for displaying content in an overlay
permalink: /design-system/modal/
category: Overlay
componentType: modal
navOrder: 10
navLabel: Modal
tags:
  - component
  - overlay
  - modal
  - dialog
  - popup
  - lightbox
templateEngineOverride: njk, md
---

# Modal

Modal components display content in an overlay that requires user interaction. The ClearCo UI library provides a comprehensive Modal component with multiple sizes, variants, and features.

## Basic Modal

{% componentDemo "modal" %}
title: Basic Modal
content: This is a basic modal dialog.
trigger: Open Modal
{% endcomponentDemo %}

## Modal Sizes

### Extra Small

{% componentDemo "modal" %}
title: Extra Small Modal
content: This is an extra small modal.
size: xs
trigger: XS Modal
{% endcomponentDemo %}

### Small

{% componentDemo "modal" %}
title: Small Modal
content: This is a small modal.
size: sm
trigger: Small Modal
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "modal" %}
title: Medium Modal
content: This is a medium modal (default size).
size: md
trigger: Medium Modal
{% endcomponentDemo %}

### Large

{% componentDemo "modal" %}
title: Large Modal
content: This is a large modal with more space for content.
size: lg
trigger: Large Modal
{% endcomponentDemo %}

### Extra Large

{% componentDemo "modal" %}
title: Extra Large Modal
content: This is an extra large modal.
size: xl
trigger: XL Modal
{% endcomponentDemo %}

### Full Screen

{% componentDemo "modal" %}
title: Full Screen Modal
content: This modal takes up the entire screen.
size: full
trigger: Full Screen
{% endcomponentDemo %}

## Modal with Footer Actions

{% componentDemo "modal" %}
title: Confirm Action
content: Are you sure you want to proceed with this action?
trigger: Open Confirmation
withFooter: true
primaryAction: Confirm
secondaryAction: Cancel
{% endcomponentDemo %}

## Modal Without Close Button

{% componentDemo "modal" %}
title: No Close Button
content: This modal can only be closed by clicking the footer buttons.
trigger: Open Modal
withCloseButton: false
withFooter: true
primaryAction: OK
{% endcomponentDemo %}

## Modal with Scrollable Content

{% componentDemo "modal" %}
title: Long Content Modal
content: This modal has a lot of content that requires scrolling to view it all. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
trigger: Scrollable Modal
scrollable: true
{% endcomponentDemo %}

## Modal Variants

### Default Modal

{% componentDemo "modal" %}
variant: default
title: Default Modal
content: This is the default modal variant.
trigger: Default
{% endcomponentDemo %}

### Centered Modal

{% componentDemo "modal" %}
variant: centered
title: Centered Modal
content: This modal is vertically centered on the screen.
trigger: Centered
{% endcomponentDemo %}

### Drawer Modal (Side)

{% componentDemo "modal" %}
variant: drawer
position: right
title: Drawer Modal
content: This modal slides in from the side like a drawer.
trigger: Open Drawer
{% endcomponentDemo %}

## Modal with Form

{% componentDemo "modal" %}
title: Sign Up
content: Please fill out the form below to create your account.
trigger: Sign Up
withFooter: true
primaryAction: Create Account
secondaryAction: Cancel
withForm: true
{% endcomponentDemo %}

## Modal with Custom Header

{% componentDemo "modal" %}
title: Custom Header
content: This modal has a custom styled header with an icon.
trigger: Open Modal
withIcon: true
icon: info
iconColor: blue
{% endcomponentDemo %}

## Close on Outside Click

### Enabled (Default)

{% componentDemo "modal" %}
title: Click Outside to Close
content: Click outside this modal to close it.
trigger: Open Modal
closeOnClickOutside: true
{% endcomponentDemo %}

### Disabled

{% componentDemo "modal" %}
title: Cannot Close Outside
content: Clicking outside will not close this modal.
trigger: Open Modal
closeOnClickOutside: false
withFooter: true
primaryAction: Close
{% endcomponentDemo %}

## Modal with Loading State

{% componentDemo "modal" %}
title: Processing
content: Please wait while we process your request...
trigger: Open Modal
loading: true
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive modal demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "modal" %}
title: Confirm Action
content: Are you sure you want to proceed?
trigger: Open Modal
withFooter: true
primaryAction: Confirm
secondaryAction: Cancel
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: default, centered, drawer
- `title`: Modal title text
- `content`: Modal body content
- `trigger`: Button text to open modal
- `size`: xs, sm, md, lg, xl, full
- `position`: left, right, top, bottom (for drawer variant)
- `withCloseButton`: true/false (show close button)
- `withFooter`: true/false (show footer)
- `primaryAction`: Primary action button text
- `secondaryAction`: Secondary action button text
- `scrollable`: true/false (make content scrollable)
- `closeOnClickOutside`: true/false (close when clicking outside)
- `withForm`: true/false (include form elements)
- `withIcon`: true/false (show header icon)
- `icon`: Icon name
- `iconColor`: Icon color
- `loading`: true/false (show loading state)
