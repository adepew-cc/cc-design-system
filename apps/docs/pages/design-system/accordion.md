---
layout: layouts/base.njk
title: Accordion
description: Accordion component for organizing content in collapsible sections
permalink: /design-system/accordion/
category: Data Display
componentType: accordion
navOrder: 30
navLabel: Accordion
tags:
  - component
  - data-display
  - accordion
  - collapse
  - expand
  - panel
templateEngineOverride: njk, md
---

# Accordion

Accordion components organize content into collapsible sections. The ClearCo UI library provides a comprehensive Accordion component with multiple variants and features.

## Basic Accordion

{% componentDemo "accordion" %}
items: [{"title": "Section 1", "content": "Content for section 1"}, {"title": "Section 2", "content": "Content for section 2"}, {"title": "Section 3", "content": "Content for section 3"}]
{% endcomponentDemo %}

## Accordion Variants

### Default Accordion

{% componentDemo "accordion" %}
variant: default
items: [{"title": "What is your return policy?", "content": "We offer a 30-day return policy on all items."}, {"title": "How long does shipping take?", "content": "Standard shipping takes 5-7 business days."}, {"title": "Do you ship internationally?", "content": "Yes, we ship to most countries worldwide."}]
{% endcomponentDemo %}

### Separated Accordion

{% componentDemo "accordion" %}
variant: separated
items: [{"title": "Account Settings", "content": "Manage your account preferences and settings."}, {"title": "Privacy", "content": "Control your privacy and data sharing options."}, {"title": "Notifications", "content": "Configure email and push notifications."}]
{% endcomponentDemo %}

### Contained Accordion

{% componentDemo "accordion" %}
variant: contained
items: [{"title": "Getting Started", "content": "Learn the basics of using the platform."}, {"title": "Advanced Features", "content": "Explore advanced functionality and integrations."}, {"title": "Troubleshooting", "content": "Solutions to common issues."}]
{% endcomponentDemo %}

## Accordion with Icons

{% componentDemo "accordion" %}
withIcons: true
items: [{"title": "Dashboard", "content": "Access your main dashboard.", "icon": "dashboard"}, {"title": "Analytics", "content": "View detailed analytics and reports.", "icon": "chart"}, {"title": "Settings", "content": "Configure application settings.", "icon": "settings"}]
{% endcomponentDemo %}

## Multiple Open Sections

{% componentDemo "accordion" %}
multiple: true
items: [{"title": "Personal Information", "content": "Update your personal details."}, {"title": "Contact Information", "content": "Manage your contact details."}, {"title": "Preferences", "content": "Set your preferences."}]
{% endcomponentDemo %}

## Accordion with Default Open

{% componentDemo "accordion" %}
defaultValue: 0
items: [{"title": "Overview", "content": "This section is open by default."}, {"title": "Details", "content": "Additional details here."}, {"title": "Summary", "content": "Summary information."}]
{% endcomponentDemo %}

## Disabled Accordion Item

{% componentDemo "accordion" %}
items: [{"title": "Available Section", "content": "This section is available."}, {"title": "Locked Section", "content": "This content is locked.", "disabled": true}, {"title": "Another Available Section", "content": "This section is also available."}]
{% endcomponentDemo %}

## Accordion Sizes

### Small

{% componentDemo "accordion" %}
size: sm
items: [{"title": "Small Item 1", "content": "Content 1"}, {"title": "Small Item 2", "content": "Content 2"}]
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "accordion" %}
size: md
items: [{"title": "Medium Item 1", "content": "Content 1"}, {"title": "Medium Item 2", "content": "Content 2"}]
{% endcomponentDemo %}

### Large

{% componentDemo "accordion" %}
size: lg
items: [{"title": "Large Item 1", "content": "Content 1"}, {"title": "Large Item 2", "content": "Content 2"}]
{% endcomponentDemo %}

## Accordion with Chevron Position

### Chevron Right (Default)

{% componentDemo "accordion" %}
chevronPosition: right
items: [{"title": "Section 1", "content": "Content 1"}, {"title": "Section 2", "content": "Content 2"}]
{% endcomponentDemo %}

### Chevron Left

{% componentDemo "accordion" %}
chevronPosition: left
items: [{"title": "Section 1", "content": "Content 1"}, {"title": "Section 2", "content": "Content 2"}]
{% endcomponentDemo %}

## Accordion Colors

{% componentDemo "accordion" %}
variant: contained
color: blue
items: [{"title": "Blue Accordion", "content": "This accordion uses a blue color scheme."}]
{% endcomponentDemo %}

{% componentDemo "accordion" %}
variant: contained
color: green
items: [{"title": "Green Accordion", "content": "This accordion uses a green color scheme."}]
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive accordion demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "accordion" %}
items: [{"title": "Section 1", "content": "Content 1"}, {"title": "Section 2", "content": "Content 2"}]
multiple: true
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: default, separated, contained
- `items`: Array of accordion items with title, content, icon, and disabled props
- `size`: sm, md, lg
- `color`: blue, green, red, yellow, gray
- `multiple`: true/false (allow multiple sections open)
- `defaultValue`: Index or array of indices for default open sections
- `withIcons`: true/false (show icons)
- `chevronPosition`: left, right (default right)
