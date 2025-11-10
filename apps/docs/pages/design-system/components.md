---
layout: "layouts/base.njk"
title: "Components"
description: "Explore our comprehensive library of reusable UI components from the ClearCo UI design system."
permalink: "/design-system/components/"
---

# Components

Explore our comprehensive library of reusable UI components built with the ClearCo UI design system. Each component includes live interactive demos, usage guidelines, and code examples.

## Overview

The ClearCo UI component library provides **22 production-ready components** organized into five categories. All components support multiple variants, sizes, and states to fit your design needs.

### Quick Stats

- **22 Components** across 5 categories
- **Multiple Variants** for each component
- **Interactive Demos** with live code examples
- **Decap CMS Integration** for easy content management
- **Accessible** and keyboard navigable
- **Responsive** design built-in

---

## Form Components

Build powerful forms with our comprehensive set of input components.

{% for component in componentNavigation.components %}
{% if component.category == "Form" %}
- [**{{ component.label }}**]({{ component.href }}) - {{ component.description }}
{% endif %}
{% endfor %}

---

## Feedback Components

Communicate important information and status updates to users.

{% for component in componentNavigation.components %}
{% if component.category == "Feedback" %}
- [**{{ component.label }}**]({{ component.href }}) - {{ component.description }}
{% endif %}
{% endfor %}

---

## Data Display Components

Organize and present data in clear, scannable formats.

{% for component in componentNavigation.components %}
{% if component.category == "Data Display" %}
- [**{{ component.label }}**]({{ component.href }}) - {{ component.description }}
{% endif %}
{% endfor %}

---

## Navigation Components

Help users navigate through your application effectively.

{% for component in componentNavigation.components %}
{% if component.category == "Navigation" %}
- [**{{ component.label }}**]({{ component.href }}) - {{ component.description }}
{% endif %}
{% endfor %}

---

## Overlay Components

Display contextual content and interactions in overlays.

{% for component in componentNavigation.components %}
{% if component.category == "Overlay" %}
- [**{{ component.label }}**]({{ component.href }}) - {{ component.description }}
{% endif %}
{% endfor %}

---

## Usage with Decap CMS

All component pages are editable through Decap CMS. Content editors can:

- Update component descriptions and examples
- Add or modify component demos
- Adjust navigation order and labels
- Add tags for improved searchability

The navigation structure is automatically generated from page frontmatter, making it easy to manage without touching code.

## Interactive Demos

Each component page includes interactive demos using the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "button" %}
variant: filled
size: md
label: Click Me!
color: blue
{% endcomponentDemo %}{% endraw %}
```

These demos render live, interactive instances of each component using Preact islands for optimal performance.

