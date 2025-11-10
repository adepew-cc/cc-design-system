---
layout: layouts/base.njk
title: Switch
description: Toggle switch component for binary on/off states
permalink: /design-system/switch/
category: Form
componentType: switch
navOrder: 70
navLabel: Switch
tags:
  - component
  - form
  - switch
  - toggle
  - input
  - boolean
templateEngineOverride: njk, md
---

# Switch

Switch components allow users to toggle between two states, typically on and off. The ClearCo UI library provides a comprehensive Switch component with multiple sizes and states.

## Basic Switch

{% componentDemo "switch" %}
label: Enable notifications
{% endcomponentDemo %}

## Switch Variants

### With Description

{% componentDemo "switch" %}
label: Auto-save
description: Automatically save changes as you type
{% endcomponentDemo %}

### With On/Off Labels

{% componentDemo "switch" %}
label: Dark Mode
onLabel: On
offLabel: Off
{% endcomponentDemo %}

### With Error

{% componentDemo "switch" %}
label: Accept terms
error: You must accept the terms to continue
{% endcomponentDemo %}

## Switch Sizes

### Extra Small

{% componentDemo "switch" %}
label: Extra Small Switch
size: xs
{% endcomponentDemo %}

### Small

{% componentDemo "switch" %}
label: Small Switch
size: sm
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "switch" %}
label: Medium Switch
size: md
{% endcomponentDemo %}

### Large

{% componentDemo "switch" %}
label: Large Switch
size: lg
{% endcomponentDemo %}

### Extra Large

{% componentDemo "switch" %}
label: Extra Large Switch
size: xl
{% endcomponentDemo %}

## Switch States

### Checked (On)

{% componentDemo "switch" %}
label: Enabled Feature
checked: true
{% endcomponentDemo %}

### Disabled

{% componentDemo "switch" %}
label: Disabled Switch
disabled: true
{% endcomponentDemo %}

### Disabled & Checked

{% componentDemo "switch" %}
label: Disabled & Checked
checked: true
disabled: true
{% endcomponentDemo %}

## Switch Colors

{% componentDemo "switch" %}
label: Blue Switch
color: blue
checked: true
{% endcomponentDemo %}

{% componentDemo "switch" %}
label: Green Switch
color: green
checked: true
{% endcomponentDemo %}

{% componentDemo "switch" %}
label: Red Switch
color: red
checked: true
{% endcomponentDemo %}

## Switch Label Position

### Label on Right (Default)

{% componentDemo "switch" %}
label: Notifications
labelPosition: right
{% endcomponentDemo %}

### Label on Left

{% componentDemo "switch" %}
label: Notifications
labelPosition: left
{% endcomponentDemo %}

## Switch with Icons

{% componentDemo "switch" %}
label: WiFi
checked: true
thumbIcon: wifi
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive switch demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "switch" %}
label: Enable notifications
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `label`: Switch label text
- `description`: Helper text below the switch
- `size`: xs, sm, md, lg, xl
- `color`: blue, green, red, yellow, gray
- `checked`: true/false (checked/on state)
- `disabled`: true/false
- `error`: Error message (shows error state)
- `onLabel`: Label shown when switch is on
- `offLabel`: Label shown when switch is off
- `labelPosition`: left, right (default right)
- `thumbIcon`: Icon to show in the thumb
