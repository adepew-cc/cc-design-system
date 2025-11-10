---
layout: layouts/base.njk
title: Pagination
description: Pagination component for navigating through pages of content
permalink: /design-system/pagination/
category: Navigation
componentType: pagination
navOrder: 20
navLabel: Pagination
tags:
  - component
  - navigation
  - pagination
  - pager
  - pages
templateEngineOverride: njk, md
---

# Pagination

Pagination components allow users to navigate through pages of content. The ClearCo UI library provides a comprehensive Pagination component with multiple variants and features.

## Basic Pagination

{% componentDemo "pagination" %}
total: 100
page: 1
{% endcomponentDemo %}

## Pagination Variants

### Default Pagination

{% componentDemo "pagination" %}
variant: default
total: 50
page: 1
pageSize: 10
{% endcomponentDemo %}

### Outline Pagination

{% componentDemo "pagination" %}
variant: outline
total: 100
page: 5
{% endcomponentDemo %}

### Filled Pagination

{% componentDemo "pagination" %}
variant: filled
total: 100
page: 3
{% endcomponentDemo %}

## Pagination with Page Size

{% componentDemo "pagination" %}
total: 100
page: 1
pageSize: 10
showTotal: true
{% endcomponentDemo %}

## Pagination Sizes

### Small

{% componentDemo "pagination" %}
size: sm
total: 50
page: 2
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "pagination" %}
size: md
total: 50
page: 2
{% endcomponentDemo %}

### Large

{% componentDemo "pagination" %}
size: lg
total: 50
page: 2
{% endcomponentDemo %}

## Simple Pagination

### With Previous/Next Only

{% componentDemo "pagination" %}
simple: true
total: 100
page: 5
{% endcomponentDemo %}

### With Jump to Page

{% componentDemo "pagination" %}
withJump: true
total: 100
page: 1
{% endcomponentDemo %}

## Pagination with Boundaries

{% componentDemo "pagination" %}
total: 200
page: 10
boundaries: 2
siblings: 1
{% endcomponentDemo %}

## Pagination Colors

### Blue

{% componentDemo "pagination" %}
variant: filled
color: blue
total: 50
page: 3
{% endcomponentDemo %}

### Green

{% componentDemo "pagination" %}
variant: filled
color: green
total: 50
page: 3
{% endcomponentDemo %}

### Red

{% componentDemo "pagination" %}
variant: filled
color: red
total: 50
page: 3
{% endcomponentDemo %}

## Pagination with Total Count

{% componentDemo "pagination" %}
total: 250
page: 5
pageSize: 10
showTotal: true
totalLabel: items
{% endcomponentDemo %}

## Pagination with Page Size Selector

{% componentDemo "pagination" %}
total: 100
page: 1
pageSize: 10
showPageSize: true
pageSizeOptions: [10, 20, 50, 100]
{% endcomponentDemo %}

## Compact Pagination

{% componentDemo "pagination" %}
compact: true
total: 100
page: 5
{% endcomponentDemo %}

## Pagination Position

### Left Aligned

{% componentDemo "pagination" %}
total: 50
page: 2
position: left
{% endcomponentDemo %}

### Center Aligned (Default)

{% componentDemo "pagination" %}
total: 50
page: 2
position: center
{% endcomponentDemo %}

### Right Aligned

{% componentDemo "pagination" %}
total: 50
page: 2
position: right
{% endcomponentDemo %}

## Disabled Pagination

{% componentDemo "pagination" %}
total: 50
page: 2
disabled: true
{% endcomponentDemo %}

## Responsive Pagination

{% componentDemo "pagination" %}
total: 100
page: 5
responsive: true
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive pagination demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "pagination" %}
total: 100
page: 5
pageSize: 10
showTotal: true
color: blue
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: default, outline, filled
- `total`: Total number of items
- `page`: Current page number
- `pageSize`: Items per page (default 10)
- `size`: sm, md, lg
- `color`: blue, green, red, yellow, gray
- `simple`: true/false (show only prev/next)
- `compact`: true/false (compact layout)
- `disabled`: true/false (disable pagination)
- `showTotal`: true/false (show total count)
- `totalLabel`: Label for total count (e.g., "items", "results")
- `showPageSize`: true/false (show page size selector)
- `pageSizeOptions`: Array of page size options
- `withJump`: true/false (show jump to page input)
- `boundaries`: Number of boundary pages to show
- `siblings`: Number of sibling pages to show
- `position`: left, center, right
- `responsive`: true/false (responsive behavior)
