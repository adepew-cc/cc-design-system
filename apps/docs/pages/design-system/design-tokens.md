---
layout: layouts/base.njk
title: Design Tokens
description: Design tokens are the foundational building blocks of our design system.
permalink: /design-system/design-tokens/
---

# Design Tokens

Design tokens are the foundational building blocks of our design system. They represent the smallest design decisions such as colors, typography, spacing, and more.

## What are Design Tokens?

Design tokens are named entities that store visual design attributes. They are used in place of hard-coded values to ensure consistency across products and platforms.

## Token Categories

### Colors
- Primary colors
- Secondary colors
- Neutral colors
- Semantic colors (success, error, warning, info)

### Typography
- Font families
- Font sizes
- Font weights
- Line heights

### Spacing
- Margins
- Paddings
- Gaps
- Border radius values

### Shadows
- Elevation levels
- Drop shadow specifications

## Using Design Tokens

### In CSS
```css
.button-primary {
  background: var(--color-primary);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
}
```

### In JavaScript
```javascript
import { tokens } from '@clearcompany/design-tokens';

const primaryColor = tokens.color.primary;
```

## Benefits

- **Consistency**: Ensures visual consistency across all products
- **Scalability**: Easy to update design decisions globally
- **Platform-agnostic**: Works across web, mobile, and other platforms
- **Accessibility**: Built-in accessibility standards
