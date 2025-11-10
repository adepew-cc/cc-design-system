---
layout: layouts/base.njk
title: Checkbox
description: Checkbox input component for selecting multiple options
permalink: /design-system/checkbox/
category: Form
componentType: checkbox
navOrder: 50
navLabel: Checkbox
tags:
  - component
  - form
  - checkbox
  - selection
  - input
  - toggle
templateEngineOverride: njk, md
---

# Checkbox

Checkbox components allow users to select one or more options from a set. The ClearCo UI library provides a comprehensive Checkbox component with multiple sizes and states.

## Basic Checkbox

{% componentDemo "checkbox" %}
label: Accept terms and conditions
{% endcomponentDemo %}

## Checkbox Variants

### With Description

{% componentDemo "checkbox" %}
label: Subscribe to newsletter
description: Receive updates about new features and products
{% endcomponentDemo %}

### Indeterminate State

{% componentDemo "checkbox" %}
label: Select all items
indeterminate: true
{% endcomponentDemo %}

### With Error

{% componentDemo "checkbox" %}
label: I agree to the privacy policy
error: You must accept the privacy policy to continue
{% endcomponentDemo %}

## Checkbox Sizes

### Extra Small

{% componentDemo "checkbox" %}
label: Extra Small Checkbox
size: xs
{% endcomponentDemo %}

### Small

{% componentDemo "checkbox" %}
label: Small Checkbox
size: sm
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "checkbox" %}
label: Medium Checkbox
size: md
{% endcomponentDemo %}

### Large

{% componentDemo "checkbox" %}
label: Large Checkbox
size: lg
{% endcomponentDemo %}

### Extra Large

{% componentDemo "checkbox" %}
label: Extra Large Checkbox
size: xl
{% endcomponentDemo %}

## Checkbox States

### Checked

{% componentDemo "checkbox" %}
label: Checked Checkbox
checked: true
{% endcomponentDemo %}

### Disabled

{% componentDemo "checkbox" %}
label: Disabled Checkbox
disabled: true
{% endcomponentDemo %}

### Disabled & Checked

{% componentDemo "checkbox" %}
label: Disabled & Checked
checked: true
disabled: true
{% endcomponentDemo %}

## Checkbox Colors

{% componentDemo "checkbox" %}
label: Blue Checkbox
color: blue
checked: true
{% endcomponentDemo %}

{% componentDemo "checkbox" %}
label: Green Checkbox
color: green
checked: true
{% endcomponentDemo %}

{% componentDemo "checkbox" %}
label: Red Checkbox
color: red
checked: true
{% endcomponentDemo %}

## Checkbox Group

{% componentDemo "checkbox" %}
label: Notifications
description: Select the types of notifications you want to receive
value: ["email", "push"]
data: [{"value": "email", "label": "Email notifications"}, {"value": "push", "label": "Push notifications"}, {"value": "sms", "label": "SMS notifications"}]
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive checkbox demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "checkbox" %}
label: Accept terms and conditions
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `label`: Checkbox label text
- `description`: Helper text below the checkbox
- `size`: xs, sm, md, lg, xl
- `color`: blue, green, red, yellow, gray
- `checked`: true/false (checked state)
- `disabled`: true/false
- `indeterminate`: true/false (shows indeterminate state)
- `error`: Error message (shows error state)
- `value`: Array of selected values (for checkbox groups)
- `data`: Array of options for checkbox groups
