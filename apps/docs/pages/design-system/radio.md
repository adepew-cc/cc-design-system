---
layout: layouts/base.njk
title: Radio
description: Radio button component for selecting a single option from a set
permalink: /design-system/radio/
category: Form
componentType: radio
navOrder: 60
navLabel: Radio
tags:
  - component
  - form
  - radio
  - selection
  - input
  - option
templateEngineOverride: njk, md
---

# Radio

Radio components allow users to select exactly one option from a set. The ClearCo UI library provides a comprehensive Radio component with multiple sizes and states.

## Basic Radio

{% componentDemo "radio" %}
label: Subscribe to newsletter
{% endcomponentDemo %}

## Radio Group

### Basic Radio Group

{% componentDemo "radio" %}
label: Subscription Plan
data: [{"value": "free", "label": "Free"}, {"value": "pro", "label": "Pro"}, {"value": "enterprise", "label": "Enterprise"}]
{% endcomponentDemo %}

### With Description

{% componentDemo "radio" %}
label: Notification Frequency
description: How often would you like to receive notifications?
data: [{"value": "realtime", "label": "Real-time", "description": "Get notified immediately"}, {"value": "daily", "label": "Daily Digest", "description": "Once per day summary"}, {"value": "weekly", "label": "Weekly Summary", "description": "Every Monday morning"}]
{% endcomponentDemo %}

### With Error

{% componentDemo "radio" %}
label: Payment Method
error: Please select a payment method
data: [{"value": "credit", "label": "Credit Card"}, {"value": "paypal", "label": "PayPal"}, {"value": "bank", "label": "Bank Transfer"}]
{% endcomponentDemo %}

## Radio Sizes

### Extra Small

{% componentDemo "radio" %}
label: Extra Small Radio
size: xs
data: [{"value": "1", "label": "Option 1"}, {"value": "2", "label": "Option 2"}]
{% endcomponentDemo %}

### Small

{% componentDemo "radio" %}
label: Small Radio
size: sm
data: [{"value": "1", "label": "Option 1"}, {"value": "2", "label": "Option 2"}]
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "radio" %}
label: Medium Radio
size: md
data: [{"value": "1", "label": "Option 1"}, {"value": "2", "label": "Option 2"}]
{% endcomponentDemo %}

### Large

{% componentDemo "radio" %}
label: Large Radio
size: lg
data: [{"value": "1", "label": "Option 1"}, {"value": "2", "label": "Option 2"}]
{% endcomponentDemo %}

### Extra Large

{% componentDemo "radio" %}
label: Extra Large Radio
size: xl
data: [{"value": "1", "label": "Option 1"}, {"value": "2", "label": "Option 2"}]
{% endcomponentDemo %}

## Radio States

### With Default Value

{% componentDemo "radio" %}
label: Delivery Method
defaultValue: standard
data: [{"value": "express", "label": "Express (1-2 days)"}, {"value": "standard", "label": "Standard (3-5 days)"}, {"value": "economy", "label": "Economy (7-10 days)"}]
{% endcomponentDemo %}

### Disabled

{% componentDemo "radio" %}
label: Disabled Radio Group
disabled: true
data: [{"value": "1", "label": "Option 1"}, {"value": "2", "label": "Option 2"}]
{% endcomponentDemo %}

### Individual Disabled Options

{% componentDemo "radio" %}
label: Select Size
data: [{"value": "s", "label": "Small"}, {"value": "m", "label": "Medium"}, {"value": "l", "label": "Large"}, {"value": "xl", "label": "Extra Large", "disabled": true}]
{% endcomponentDemo %}

## Radio Colors

{% componentDemo "radio" %}
label: Color Options
color: blue
defaultValue: blue
data: [{"value": "blue", "label": "Blue"}, {"value": "green", "label": "Green"}, {"value": "red", "label": "Red"}]
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive radio demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "radio" %}
label: Subscription Plan
data: [{"value": "free", "label": "Free"}, {"value": "pro", "label": "Pro"}]
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `label`: Radio group label text
- `description`: Helper text below the radio group
- `size`: xs, sm, md, lg, xl
- `color`: blue, green, red, yellow, gray
- `data`: Array of options with value, label, and optional description
- `defaultValue`: Default selected value
- `disabled`: true/false (disable all options)
- `error`: Error message (shows error state)
- `orientation`: horizontal, vertical (default vertical)
