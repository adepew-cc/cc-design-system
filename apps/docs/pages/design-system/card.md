---
layout: layouts/base.njk
title: Card
description: Card component for organizing and displaying related content
permalink: /design-system/card/
category: Data Display
componentType: card
navOrder: 10
navLabel: Card
tags:
  - component
  - data-display
  - card
  - container
  - layout
templateEngineOverride: njk, md
---

# Card

Card components provide a flexible container for organizing and displaying related content. The ClearCo UI library provides a comprehensive Card component with multiple variants and features.

## Basic Card

{% componentDemo "card" %}
title: Basic Card
content: This is a simple card with a title and content.
{% endcomponentDemo %}

## Card with Header and Footer

{% componentDemo "card" %}
title: Card Title
content: This card includes a header with title and a footer with actions.
footer: true
footerContent: Card footer content
{% endcomponentDemo %}

## Card Variants

### Default Card

{% componentDemo "card" %}
title: Default Card
content: This is the default card variant with standard styling.
{% endcomponentDemo %}

### Outlined Card

{% componentDemo "card" %}
variant: outline
title: Outlined Card
content: This card has an outline border instead of a shadow.
{% endcomponentDemo %}

### Elevated Card

{% componentDemo "card" %}
variant: elevated
title: Elevated Card
content: This card has a stronger shadow for more elevation.
{% endcomponentDemo %}

### Filled Card

{% componentDemo "card" %}
variant: filled
title: Filled Card
content: This card has a filled background color.
{% endcomponentDemo %}

## Card with Image

{% componentDemo "card" %}
title: Card with Image
image: /images/placeholder.jpg
imageAlt: Placeholder image
content: This card includes an image at the top.
{% endcomponentDemo %}

## Card with Actions

{% componentDemo "card" %}
title: Card with Actions
content: This card includes action buttons in the footer.
actions: true
primaryAction: Learn More
secondaryAction: Cancel
{% endcomponentDemo %}

## Card with Badge

{% componentDemo "card" %}
title: Featured Product
badge: New
badgeColor: blue
content: This card includes a badge indicator.
{% endcomponentDemo %}

## Interactive Card

### Hoverable Card

{% componentDemo "card" %}
title: Hoverable Card
content: Hover over this card to see the effect.
hoverable: true
{% endcomponentDemo %}

### Clickable Card

{% componentDemo "card" %}
title: Clickable Card
content: This entire card is clickable.
clickable: true
{% endcomponentDemo %}

## Card Sizes

### Small Card

{% componentDemo "card" %}
title: Small Card
content: This is a small card.
size: sm
{% endcomponentDemo %}

### Medium Card (Default)

{% componentDemo "card" %}
title: Medium Card
content: This is a medium card (default size).
size: md
{% endcomponentDemo %}

### Large Card

{% componentDemo "card" %}
title: Large Card
content: This is a large card with more padding.
size: lg
{% endcomponentDemo %}

## Card with Sections

{% componentDemo "card" %}
title: Multi-section Card
sections: true
content: This card has multiple sections for organized content.
sectionContent: [{"title": "Section 1", "content": "First section content"}, {"title": "Section 2", "content": "Second section content"}]
{% endcomponentDemo %}

## Card Colors

### Blue Card

{% componentDemo "card" %}
title: Blue Card
content: This card uses a blue color scheme.
color: blue
variant: filled
{% endcomponentDemo %}

### Green Card

{% componentDemo "card" %}
title: Green Card
content: This card uses a green color scheme.
color: green
variant: filled
{% endcomponentDemo %}

### Red Card

{% componentDemo "card" %}
title: Red Card
content: This card uses a red color scheme.
color: red
variant: filled
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive card demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "card" %}
title: Card Title
content: Card content goes here
actions: true
primaryAction: Learn More
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: default, outline, elevated, filled
- `title`: Card title text
- `content`: Card body content
- `image`: Image URL
- `imageAlt`: Image alt text
- `size`: sm, md, lg
- `color`: blue, green, red, yellow, gray
- `hoverable`: true/false (hover effect)
- `clickable`: true/false (entire card clickable)
- `footer`: true/false (show footer)
- `footerContent`: Footer content
- `actions`: true/false (show action buttons)
- `primaryAction`: Primary button text
- `secondaryAction`: Secondary button text
- `badge`: Badge text
- `badgeColor`: Badge color
