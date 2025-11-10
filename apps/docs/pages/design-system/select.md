---
layout: layouts/base.njk
title: Select
description: Dropdown select menu component for choosing from a list of options
permalink: /design-system/select/
category: Form
componentType: select
navOrder: 40
navLabel: Select
tags:
  - component
  - form
  - select
  - dropdown
  - menu
  - options
templateEngineOverride: njk, md
---

# Select

Select components allow users to choose a value from a dropdown list of options. The ClearCo UI library provides a comprehensive Select component with multiple sizes and states.

## Basic Select

{% componentDemo "select" %}
label: Country
placeholder: Select a country
data: [{"value": "us", "label": "United States"}, {"value": "ca", "label": "Canada"}, {"value": "uk", "label": "United Kingdom"}]
{% endcomponentDemo %}

## Select Variants

### With Helper Text

{% componentDemo "select" %}
label: Department
placeholder: Choose your department
description: Select the department you work in
data: [{"value": "eng", "label": "Engineering"}, {"value": "sales", "label": "Sales"}, {"value": "hr", "label": "Human Resources"}]
{% endcomponentDemo %}

### With Error

{% componentDemo "select" %}
label: Priority
placeholder: Select priority
error: Please select a priority level
data: [{"value": "low", "label": "Low"}, {"value": "medium", "label": "Medium"}, {"value": "high", "label": "High"}]
{% endcomponentDemo %}

### Searchable

{% componentDemo "select" %}
label: City
placeholder: Search for a city
searchable: true
data: [{"value": "nyc", "label": "New York"}, {"value": "la", "label": "Los Angeles"}, {"value": "chi", "label": "Chicago"}, {"value": "hou", "label": "Houston"}]
{% endcomponentDemo %}

### Multiple Selection

{% componentDemo "select" %}
label: Skills
placeholder: Select your skills
multiple: true
data: [{"value": "js", "label": "JavaScript"}, {"value": "py", "label": "Python"}, {"value": "java", "label": "Java"}, {"value": "go", "label": "Go"}]
{% endcomponentDemo %}

## Select Sizes

### Small

{% componentDemo "select" %}
label: Small Select
size: sm
placeholder: Small size
data: [{"value": "1", "label": "Option 1"}, {"value": "2", "label": "Option 2"}]
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "select" %}
label: Medium Select
size: md
placeholder: Medium size
data: [{"value": "1", "label": "Option 1"}, {"value": "2", "label": "Option 2"}]
{% endcomponentDemo %}

### Large

{% componentDemo "select" %}
label: Large Select
size: lg
placeholder: Large size
data: [{"value": "1", "label": "Option 1"}, {"value": "2", "label": "Option 2"}]
{% endcomponentDemo %}

## Select States

### Disabled

{% componentDemo "select" %}
label: Disabled Select
disabled: true
data: [{"value": "1", "label": "Option 1"}, {"value": "2", "label": "Option 2"}]
{% endcomponentDemo %}

### Required

{% componentDemo "select" %}
label: Required Field
required: true
placeholder: This field is required
data: [{"value": "1", "label": "Option 1"}, {"value": "2", "label": "Option 2"}]
{% endcomponentDemo %}

### With Default Value

{% componentDemo "select" %}
label: Status
defaultValue: active
data: [{"value": "active", "label": "Active"}, {"value": "inactive", "label": "Inactive"}, {"value": "pending", "label": "Pending"}]
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive select demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "select" %}
label: Country
placeholder: Select a country
data: [{"value": "us", "label": "United States"}, {"value": "ca", "label": "Canada"}]
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `label`: Field label text
- `placeholder`: Placeholder text
- `size`: sm, md, lg
- `description`: Helper text below the select
- `error`: Error message (shows error state)
- `disabled`: true/false
- `required`: true/false
- `searchable`: true/false (enable search within options)
- `multiple`: true/false (allow multiple selections)
- `data`: Array of options with value and label
- `defaultValue`: Default selected value
- `clearable`: true/false (show clear button)
