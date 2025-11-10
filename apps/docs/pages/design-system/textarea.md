---
layout: layouts/base.njk
title: Textarea
description: Multi-line text area component for capturing longer user text input
permalink: /design-system/textarea/
category: Form
componentType: textarea
navOrder: 30
navLabel: Textarea
tags:
  - component
  - form
  - textarea
  - text
  - multiline
  - input
templateEngineOverride: njk, md
---

# Textarea

Textarea components allow users to enter and edit multi-line text data. The ClearCo UI library provides a comprehensive Textarea component with multiple sizes and states.

## Basic Textarea

{% componentDemo "textarea" %}
label: Description
placeholder: Enter a description...
{% endcomponentDemo %}

## Textarea Variants

### With Helper Text

{% componentDemo "textarea" %}
label: Bio
placeholder: Tell us about yourself
description: Maximum 500 characters
{% endcomponentDemo %}

### With Error

{% componentDemo "textarea" %}
label: Comments
placeholder: Enter your comments
error: This field is required
{% endcomponentDemo %}

### Auto-resize

{% componentDemo "textarea" %}
label: Message
placeholder: Type your message
autosize: true
minRows: 3
maxRows: 10
{% endcomponentDemo %}

## Textarea Sizes

### Small

{% componentDemo "textarea" %}
label: Small Textarea
size: sm
placeholder: Small size
rows: 3
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "textarea" %}
label: Medium Textarea
size: md
placeholder: Medium size
rows: 4
{% endcomponentDemo %}

### Large

{% componentDemo "textarea" %}
label: Large Textarea
size: lg
placeholder: Large size
rows: 5
{% endcomponentDemo %}

## Textarea States

### Disabled

{% componentDemo "textarea" %}
label: Disabled Textarea
disabled: true
value: This textarea is disabled
rows: 3
{% endcomponentDemo %}

### Required

{% componentDemo "textarea" %}
label: Required Field
required: true
placeholder: This field is required
rows: 3
{% endcomponentDemo %}

### Read Only

{% componentDemo "textarea" %}
label: Read Only
readOnly: true
value: This content cannot be edited
rows: 3
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive textarea demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "textarea" %}
label: Description
placeholder: Enter a description...
rows: 4
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `label`: Field label text
- `placeholder`: Placeholder text
- `size`: sm, md, lg
- `description`: Helper text below the textarea
- `error`: Error message (shows error state)
- `disabled`: true/false
- `required`: true/false
- `readOnly`: true/false
- `value`: Textarea value
- `rows`: Number of rows (default 4)
- `autosize`: true/false (auto-resize based on content)
- `minRows`: Minimum rows when autosize is enabled
- `maxRows`: Maximum rows when autosize is enabled
