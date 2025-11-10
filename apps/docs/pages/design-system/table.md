---
layout: layouts/base.njk
title: Table
description: Table component for displaying structured data in rows and columns
permalink: /design-system/table/
category: Data Display
componentType: table
navOrder: 20
navLabel: Table
tags:
  - component
  - data-display
  - table
  - data-grid
  - tabular
templateEngineOverride: njk, md
---

# Table

Table components display structured data in rows and columns. The ClearCo UI library provides a comprehensive Table component with sorting, filtering, and pagination features.

## Basic Table

{% componentDemo "table" %}
columns: ["Name", "Email", "Role"]
data: [{"name": "John Doe", "email": "john@example.com", "role": "Admin"}, {"name": "Jane Smith", "email": "jane@example.com", "role": "User"}, {"name": "Bob Johnson", "email": "bob@example.com", "role": "Editor"}]
{% endcomponentDemo %}

## Table Variants

### Default Table

{% componentDemo "table" %}
variant: default
columns: ["Product", "Price", "Stock"]
data: [{"product": "Widget A", "price": "$19.99", "stock": "In Stock"}, {"product": "Widget B", "price": "$29.99", "stock": "Low Stock"}, {"product": "Widget C", "price": "$39.99", "stock": "Out of Stock"}]
{% endcomponentDemo %}

### Striped Table

{% componentDemo "table" %}
variant: striped
columns: ["Name", "Department", "Status"]
data: [{"name": "Alice", "department": "Engineering", "status": "Active"}, {"name": "Bob", "department": "Sales", "status": "Active"}, {"name": "Charlie", "department": "Marketing", "status": "Inactive"}]
{% endcomponentDemo %}

### Bordered Table

{% componentDemo "table" %}
variant: bordered
columns: ["Task", "Priority", "Due Date"]
data: [{"task": "Design mockups", "priority": "High", "dueDate": "2024-01-15"}, {"task": "Write docs", "priority": "Medium", "dueDate": "2024-01-20"}, {"task": "Code review", "priority": "Low", "dueDate": "2024-01-25"}]
{% endcomponentDemo %}

## Table with Sorting

{% componentDemo "table" %}
sortable: true
columns: ["Name", "Age", "City"]
data: [{"name": "Alice", "age": 28, "city": "New York"}, {"name": "Bob", "age": 35, "city": "Los Angeles"}, {"name": "Charlie", "age": 22, "city": "Chicago"}]
{% endcomponentDemo %}

## Table with Selection

{% componentDemo "table" %}
selectable: true
columns: ["Item", "Category", "Price"]
data: [{"item": "Laptop", "category": "Electronics", "price": "$999"}, {"item": "Desk", "category": "Furniture", "price": "$299"}, {"item": "Chair", "category": "Furniture", "price": "$199"}]
{% endcomponentDemo %}

## Table with Actions

{% componentDemo "table" %}
withActions: true
columns: ["User", "Email", "Actions"]
data: [{"user": "John", "email": "john@example.com"}, {"user": "Jane", "email": "jane@example.com"}, {"user": "Bob", "email": "bob@example.com"}]
actions: ["Edit", "Delete"]
{% endcomponentDemo %}

## Table with Pagination

{% componentDemo "table" %}
pagination: true
pageSize: 5
columns: ["ID", "Name", "Status"]
data: [{"id": 1, "name": "Item 1", "status": "Active"}, {"id": 2, "name": "Item 2", "status": "Active"}, {"id": 3, "name": "Item 3", "status": "Inactive"}, {"id": 4, "name": "Item 4", "status": "Active"}, {"id": 5, "name": "Item 5", "status": "Active"}, {"id": 6, "name": "Item 6", "status": "Inactive"}]
{% endcomponentDemo %}

## Table Sizes

### Small Table

{% componentDemo "table" %}
size: sm
columns: ["Code", "Description"]
data: [{"code": "A1", "description": "Item A1"}, {"code": "B2", "description": "Item B2"}]
{% endcomponentDemo %}

### Medium Table (Default)

{% componentDemo "table" %}
size: md
columns: ["Code", "Description"]
data: [{"code": "A1", "description": "Item A1"}, {"code": "B2", "description": "Item B2"}]
{% endcomponentDemo %}

### Large Table

{% componentDemo "table" %}
size: lg
columns: ["Code", "Description"]
data: [{"code": "A1", "description": "Item A1"}, {"code": "B2", "description": "Item B2"}]
{% endcomponentDemo %}

## Responsive Table

{% componentDemo "table" %}
responsive: true
columns: ["Name", "Email", "Phone", "Department", "Status"]
data: [{"name": "John", "email": "john@example.com", "phone": "555-1234", "department": "Engineering", "status": "Active"}, {"name": "Jane", "email": "jane@example.com", "phone": "555-5678", "department": "Sales", "status": "Active"}]
{% endcomponentDemo %}

## Table with Loading State

{% componentDemo "table" %}
loading: true
columns: ["Name", "Email", "Role"]
data: []
{% endcomponentDemo %}

## Table with Empty State

{% componentDemo "table" %}
columns: ["Name", "Email", "Role"]
data: []
emptyMessage: No data available
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive table demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "table" %}
columns: ["Name", "Email", "Role"]
data: [{"name": "John", "email": "john@example.com", "role": "Admin"}]
sortable: true
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: default, striped, bordered
- `columns`: Array of column headers
- `data`: Array of row data objects
- `size`: sm, md, lg
- `sortable`: true/false (enable sorting)
- `selectable`: true/false (enable row selection)
- `withActions`: true/false (show actions column)
- `actions`: Array of action button labels
- `pagination`: true/false (enable pagination)
- `pageSize`: Number of rows per page
- `responsive`: true/false (responsive layout)
- `loading`: true/false (show loading state)
- `emptyMessage`: Message when no data
