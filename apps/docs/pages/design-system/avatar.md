---
layout: layouts/base.njk
title: Avatar
description: Avatar component for displaying user profile images and initials
permalink: /design-system/avatar/
category: Data Display
componentType: avatar
navOrder: 40
navLabel: Avatar
tags:
  - component
  - data-display
  - avatar
  - profile
  - user
  - image
templateEngineOverride: njk, md
---

# Avatar

Avatar components display user profile images, initials, or icons. The ClearCo UI library provides a comprehensive Avatar component with multiple variants, sizes, and features.

## Basic Avatar

### Avatar with Image

{% componentDemo "avatar" %}
src: /images/avatar-placeholder.jpg
alt: User avatar
{% endcomponentDemo %}

### Avatar with Initials

{% componentDemo "avatar" %}
initials: JD
name: John Doe
{% endcomponentDemo %}

### Avatar with Icon

{% componentDemo "avatar" %}
icon: user
{% endcomponentDemo %}

## Avatar Variants

### Image Avatar

{% componentDemo "avatar" %}
variant: image
src: /images/avatar-1.jpg
alt: Jane Smith
{% endcomponentDemo %}

### Initials Avatar

{% componentDemo "avatar" %}
variant: initials
initials: AB
name: Alice Brown
color: blue
{% endcomponentDemo %}

### Icon Avatar

{% componentDemo "avatar" %}
variant: icon
icon: person
color: gray
{% endcomponentDemo %}

## Avatar Sizes

### Extra Small

{% componentDemo "avatar" %}
size: xs
initials: XS
{% endcomponentDemo %}

### Small

{% componentDemo "avatar" %}
size: sm
initials: SM
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "avatar" %}
size: md
initials: MD
{% endcomponentDemo %}

### Large

{% componentDemo "avatar" %}
size: lg
initials: LG
{% endcomponentDemo %}

### Extra Large

{% componentDemo "avatar" %}
size: xl
initials: XL
{% endcomponentDemo %}

## Avatar Colors

{% componentDemo "avatar" %}
initials: BL
color: blue
size: lg
{% endcomponentDemo %}

{% componentDemo "avatar" %}
initials: GR
color: green
size: lg
{% endcomponentDemo %}

{% componentDemo "avatar" %}
initials: RD
color: red
size: lg
{% endcomponentDemo %}

{% componentDemo "avatar" %}
initials: YL
color: yellow
size: lg
{% endcomponentDemo %}

{% componentDemo "avatar" %}
initials: GY
color: gray
size: lg
{% endcomponentDemo %}

## Avatar Shapes

### Circle (Default)

{% componentDemo "avatar" %}
radius: circle
initials: CR
size: lg
{% endcomponentDemo %}

### Square

{% componentDemo "avatar" %}
radius: square
initials: SQ
size: lg
{% endcomponentDemo %}

### Rounded

{% componentDemo "avatar" %}
radius: rounded
initials: RN
size: lg
{% endcomponentDemo %}

## Avatar with Badge

### Status Badge

{% componentDemo "avatar" %}
src: /images/avatar-1.jpg
alt: User
badge: true
badgeColor: green
{% endcomponentDemo %}

### Notification Badge

{% componentDemo "avatar" %}
initials: JD
badge: true
badgeContent: 5
badgeColor: red
{% endcomponentDemo %}

## Avatar Group

### Basic Avatar Group

{% componentDemo "avatar" %}
group: true
avatars: [{"initials": "JD"}, {"initials": "AS"}, {"initials": "BC"}, {"initials": "DE"}]
{% endcomponentDemo %}

### Avatar Group with Limit

{% componentDemo "avatar" %}
group: true
max: 3
avatars: [{"initials": "AA"}, {"initials": "BB"}, {"initials": "CC"}, {"initials": "DD"}, {"initials": "EE"}]
{% endcomponentDemo %}

## Avatar with Border

{% componentDemo "avatar" %}
src: /images/avatar-1.jpg
alt: User
withBorder: true
size: lg
{% endcomponentDemo %}

## Clickable Avatar

{% componentDemo "avatar" %}
initials: CL
size: lg
clickable: true
{% endcomponentDemo %}

## Avatar with Tooltip

{% componentDemo "avatar" %}
initials: TT
size: lg
tooltip: John Doe
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive avatar demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "avatar" %}
initials: JD
name: John Doe
size: lg
color: blue
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: image, initials, icon
- `src`: Image URL (for image variant)
- `alt`: Image alt text
- `initials`: Initials text (for initials variant)
- `name`: Full name (used for accessibility)
- `icon`: Icon name (for icon variant)
- `size`: xs, sm, md, lg, xl
- `color`: blue, green, red, yellow, gray
- `radius`: circle, square, rounded
- `badge`: true/false (show badge)
- `badgeColor`: Badge color
- `badgeContent`: Badge content (number or text)
- `withBorder`: true/false (show border)
- `clickable`: true/false (make clickable)
- `tooltip`: Tooltip text
- `group`: true/false (avatar group mode)
- `avatars`: Array of avatar objects (for group)
- `max`: Maximum avatars to show in group
