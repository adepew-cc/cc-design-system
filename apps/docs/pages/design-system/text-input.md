---
layout: layouts/base.njk
title: Text Input
description: Text input field component for capturing user text data
permalink: /design-system/text-input/
category: Form
componentType: textinput
navOrder: 20
navLabel: Text Input
tags:
  - component
  - form
  - input
  - text
  - field
templateEngineOverride: njk, md
---

# Text Input

Text input fields allow users to enter and edit text data. The ClearCo UI library provides a comprehensive TextInput component with multiple variants, sizes, and states.

## Basic Text Input

{% componentDemo "textinput" %}
placeholder: Enter your name
label: Name
{% endcomponentDemo %}

## Input Variants

### With Label

{% componentDemo "textinput" %}
label: Email Address
placeholder: user@example.com
type: email
{% endcomponentDemo %}

### With Helper Text

{% componentDemo "textinput" %}
label: Username
placeholder: username
description: Choose a unique username
{% endcomponentDemo %}

### With Error

{% componentDemo "textinput" %}
label: Password
type: password
error: Password must be at least 8 characters
{% endcomponentDemo %}

## Input Sizes

### Small

{% componentDemo "textinput" %}
label: Small Input
size: sm
placeholder: Small size
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "textinput" %}
label: Medium Input
size: md
placeholder: Medium size
{% endcomponentDemo %}

### Large

{% componentDemo "textinput" %}
label: Large Input
size: lg
placeholder: Large size
{% endcomponentDemo %}

## Input States

### Disabled

{% componentDemo "textinput" %}
label: Disabled Input
disabled: true
value: This is disabled
{% endcomponentDemo %}

### Required

{% componentDemo "textinput" %}
label: Required Field
required: true
placeholder: This field is required
{% endcomponentDemo %}

### Read Only

{% componentDemo "textinput" %}
label: Read Only
readOnly: true
value: This value cannot be edited
{% endcomponentDemo %}

## Input Types

### Email

{% componentDemo "textinput" %}
label: Email
type: email
placeholder: user@example.com
{% endcomponentDemo %}

### Password

{% componentDemo "textinput" %}
label: Password
type: password
placeholder: Enter password
{% endcomponentDemo %}

### Number

{% componentDemo "textinput" %}
label: Age
type: number
placeholder: Enter age
{% endcomponentDemo %}

### Search

{% componentDemo "textinput" %}
label: Search
type: search
placeholder: Search...
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive text input demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "textinput" %}
label: Email Address
placeholder: user@example.com
type: email
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `label`: Field label text
- `placeholder`: Placeholder text
- `type`: text, email, password, number, search, tel, url
- `size`: sm, md, lg
- `description`: Helper text below the input
- `error`: Error message (shows error state)
- `disabled`: true/false
- `required`: true/false
- `readOnly`: true/false
- `value`: Input value
