---
layout: layouts/base.njk
title: Tabs
description: Tabs component for organizing content into switchable views
permalink: /design-system/tabs/
category: Navigation
componentType: tabs
navOrder: 10
navLabel: Tabs
tags:
  - component
  - navigation
  - tabs
  - tabbed
  - panel
  - switch
templateEngineOverride: njk, md
---

# Tabs

Tabs components organize content into multiple views that users can switch between. The ClearCo UI library provides a comprehensive Tabs component with multiple variants and features.

## Basic Tabs

{% componentDemo "tabs" %}
tabs: [{"label": "Tab 1", "content": "Content for tab 1"}, {"label": "Tab 2", "content": "Content for tab 2"}, {"label": "Tab 3", "content": "Content for tab 3"}]
{% endcomponentDemo %}

## Tabs Variants

### Default Tabs

{% componentDemo "tabs" %}
variant: default
tabs: [{"label": "Overview", "content": "Overview content"}, {"label": "Details", "content": "Details content"}, {"label": "Settings", "content": "Settings content"}]
{% endcomponentDemo %}

### Outline Tabs

{% componentDemo "tabs" %}
variant: outline
tabs: [{"label": "Profile", "content": "Profile information"}, {"label": "Account", "content": "Account settings"}, {"label": "Security", "content": "Security options"}]
{% endcomponentDemo %}

### Pills Tabs

{% componentDemo "tabs" %}
variant: pills
tabs: [{"label": "All", "content": "All items"}, {"label": "Active", "content": "Active items"}, {"label": "Archived", "content": "Archived items"}]
{% endcomponentDemo %}

## Tabs with Icons

{% componentDemo "tabs" %}
tabs: [{"label": "Home", "icon": "home", "content": "Home content"}, {"label": "Profile", "icon": "user", "content": "Profile content"}, {"label": "Settings", "icon": "settings", "content": "Settings content"}]
{% endcomponentDemo %}

## Tabs with Default Selection

{% componentDemo "tabs" %}
defaultValue: 1
tabs: [{"label": "First", "content": "First tab content"}, {"label": "Second", "content": "Second tab is selected by default"}, {"label": "Third", "content": "Third tab content"}]
{% endcomponentDemo %}

## Tabs Orientation

### Horizontal Tabs (Default)

{% componentDemo "tabs" %}
orientation: horizontal
tabs: [{"label": "Tab 1", "content": "Horizontal tab 1"}, {"label": "Tab 2", "content": "Horizontal tab 2"}, {"label": "Tab 3", "content": "Horizontal tab 3"}]
{% endcomponentDemo %}

### Vertical Tabs

{% componentDemo "tabs" %}
orientation: vertical
tabs: [{"label": "Dashboard", "content": "Dashboard content"}, {"label": "Analytics", "content": "Analytics content"}, {"label": "Reports", "content": "Reports content"}]
{% endcomponentDemo %}

## Tabs Sizes

### Small

{% componentDemo "tabs" %}
size: sm
tabs: [{"label": "Small 1", "content": "Content 1"}, {"label": "Small 2", "content": "Content 2"}]
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "tabs" %}
size: md
tabs: [{"label": "Medium 1", "content": "Content 1"}, {"label": "Medium 2", "content": "Content 2"}]
{% endcomponentDemo %}

### Large

{% componentDemo "tabs" %}
size: lg
tabs: [{"label": "Large 1", "content": "Content 1"}, {"label": "Large 2", "content": "Content 2"}]
{% endcomponentDemo %}

## Tabs with Badges

{% componentDemo "tabs" %}
tabs: [{"label": "Messages", "badge": "5", "content": "Messages content"}, {"label": "Notifications", "badge": "12", "content": "Notifications content"}, {"label": "Updates", "badge": "new", "content": "Updates content"}]
{% endcomponentDemo %}

## Disabled Tabs

{% componentDemo "tabs" %}
tabs: [{"label": "Enabled", "content": "This tab is enabled"}, {"label": "Disabled", "content": "This content is locked", "disabled": true}, {"label": "Also Enabled", "content": "This tab is also enabled"}]
{% endcomponentDemo %}

## Tabs Colors

### Blue

{% componentDemo "tabs" %}
variant: pills
color: blue
tabs: [{"label": "Tab 1", "content": "Blue tabs"}, {"label": "Tab 2", "content": "Content 2"}]
{% endcomponentDemo %}

### Green

{% componentDemo "tabs" %}
variant: pills
color: green
tabs: [{"label": "Tab 1", "content": "Green tabs"}, {"label": "Tab 2", "content": "Content 2"}]
{% endcomponentDemo %}

### Red

{% componentDemo "tabs" %}
variant: pills
color: red
tabs: [{"label": "Tab 1", "content": "Red tabs"}, {"label": "Tab 2", "content": "Content 2"}]
{% endcomponentDemo %}

## Full Width Tabs

{% componentDemo "tabs" %}
grow: true
tabs: [{"label": "Tab 1", "content": "Content 1"}, {"label": "Tab 2", "content": "Content 2"}, {"label": "Tab 3", "content": "Content 3"}]
{% endcomponentDemo %}

## Tabs with Loading State

{% componentDemo "tabs" %}
loading: true
tabs: [{"label": "Tab 1", "content": "Loading content..."}, {"label": "Tab 2", "content": "Content 2"}]
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive tabs demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "tabs" %}
tabs: [{"label": "Tab 1", "content": "Content 1"}, {"label": "Tab 2", "content": "Content 2"}]
variant: pills
color: blue
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: default, outline, pills
- `tabs`: Array of tab objects with label, content, icon, badge, and disabled props
- `defaultValue`: Index of default active tab
- `orientation`: horizontal, vertical
- `size`: sm, md, lg
- `color`: blue, green, red, yellow, gray
- `grow`: true/false (tabs fill available width)
- `loading`: true/false (show loading state)
