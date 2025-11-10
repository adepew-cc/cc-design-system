---
layout: layouts/base.njk
title: Design Tokens
description: DTCG-compliant design tokens that power the ClearCompany Design System with 140+ tokens for colors, typography, spacing, and more.
permalink: /design-system/design-tokens/
---

# Design Tokens

Design tokens are the foundational building blocks of our design system. They represent the smallest design decisions such as colors, typography, spacing, and more—all following the W3C Design Tokens Community Group (DTCG) v1.0 specification.

## What are Design Tokens?

Design tokens are named entities that store visual design attributes. They are used in place of hard-coded values to ensure consistency across products and platforms. Our token system includes **140 tokens** (130 light mode + 10 dark mode overrides) organized into a two-tier architecture.

<div style="margin: 2rem 0; padding: 1.5rem; background: var(--mantine-color-blue-0); border-left: 4px solid var(--mantine-color-blue-6); border-radius: 6px;">
  <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">ℹ️ Custom Typography</div>
  <div style="font-size: 0.875rem; color: var(--mantine-color-gray-8); line-height: 1.5;">
    Unlike Mantine's default system fonts, our design system uses <strong>custom web fonts</strong> for enhanced accessibility and brand consistency:
    <strong>Atkinson Hyperlegible Next</strong> for headings and <strong>Public Sans</strong> for body text.
    Learn more in our <a href="/brand-guidelines/typography" style="color: var(--mantine-color-blue-6); text-decoration: underline;">Typography Guidelines</a>.
  </div>
</div>

## DTCG v1.0 Compliance

We follow the [W3C Design Tokens Community Group specification v1.0](https://www.designtokens.org/), which provides:

- **Standardized format**: JSON-based token definitions with `$value`, `$type`, and `$description` properties
- **Alias support**: Reference other tokens using `{token.path}` syntax
- **Type safety**: Explicit token types (color, dimension, fontFamily, etc.)
- **Platform-agnostic**: Transform tokens to CSS, JSON, or any platform

## Token Architecture

Our tokens use a **two-tier system** for maximum flexibility:

### Primitive Tokens
Raw design values that rarely change. Examples:
- Color scales: `color.blue.0` through `color.blue.9` (10-shade system)
- Fixed dimensions: `spacing.md` = `1rem`
- Font stacks: `typography.fontFamily.body`

### Semantic Tokens
Context-specific tokens that reference primitives. These adapt for light/dark modes:
- `color.primary` → `{color.blue.6}`
- `color.text.default` → `{color.gray.9}` (light) / `{color.dark.0}` (dark)
- `color.border.default` → `{color.gray.3}` (light) / `{color.dark.4}` (dark)

This architecture lets us change semantic meaning (e.g., swap primary color) without touching primitive values.

## Token Categories

We provide 8 categories of design tokens:

### [Colors](/design-system/tokens/colors)
**80 tokens** across 7 color scales (blue, gray, red, green, yellow, orange, dark) + semantic colors
- Primitive colors: 10-shade system (0=lightest, 9=darkest) inspired by Mantine v8.1.1
- Semantic colors: `primary`, `text.*`, `background.*`, `border.*`, `success`, `error`, `warning`, `info`
- Dark mode: 10 overrides for semantic colors

### [Typography](/design-system/tokens/typography)
**21 tokens** for font families, sizes, weights, and line heights with live examples
- Font families: **Atkinson Hyperlegible Next** (headings), **Public Sans** (body), system monospace (code)
- Font sizes: `xs` (12px) through `4xl` (36px)
- Font weights: `normal` (400), `medium` (500), `semibold` (600), `bold` (700)
- Line heights: `tight` (1.25), `normal` (1.5), `relaxed` (1.75)

### [Spacing](/design-system/tokens/spacing)
**6 tokens** for consistent spacing across layouts
- `xs` (10px), `sm` (12px), `md` (16px), `lg` (20px), `xl` (32px), `2xl` (48px)

### [Radius](/design-system/tokens/radius)
**6 tokens** for border radius values
- `xs` (2px), `sm` (4px), `md` (8px), `lg` (16px), `xl` (32px), `full` (9999px)

### [Shadow](/design-system/tokens/shadow)
**5 tokens** for elevation and depth
- `xs`, `sm`, `md`, `lg`, `xl` - progressively larger shadows

### [Breakpoint](/design-system/tokens/breakpoints)
**5 tokens** for responsive design
- `xs` (576px), `sm` (768px), `md` (992px), `lg` (1200px), `xl` (1408px)

### [Z-Index](/design-system/tokens/z-index)
**5 tokens** for layering
- `app` (100), `modal` (200), `popover` (300), `overlay` (400), `max` (9999)

## Using Design Tokens

### In CSS
Our tokens compile to CSS custom properties with the `--mantine-` prefix:

```css
.button-primary {
  background: var(--mantine-color-primary);
  padding: var(--mantine-spacing-md);
  border-radius: var(--mantine-radius-md);
  box-shadow: var(--mantine-shadow-sm);
}

.text-heading {
  font-family: var(--mantine-typography-fontFamily-heading);
  font-size: var(--mantine-typography-fontSize-2xl);
  font-weight: var(--mantine-typography-fontWeight-bold);
  line-height: var(--mantine-typography-lineHeight-tight);
}
```

### Dark Mode
Dark mode is activated via the `[data-theme="dark"]` attribute on the `<html>` element:

```css
/* Automatically uses light mode tokens by default */
color: var(--mantine-color-text-default); /* #212529 in light mode */

/* Automatically switches when data-theme="dark" */
[data-theme="dark"] {
  /* Same variable, different value */
  --mantine-color-text-default: #C1C2C5;
}
```

### Legacy Compatibility
We provide backwards-compatible aliases for existing code:

```css
/* Legacy (still works) */
background: var(--color-primary);
padding: var(--spacing-md);

/* New (preferred) */
background: var(--mantine-color-primary);
padding: var(--mantine-spacing-md);
```

## Token Workflow

### Building Tokens
Compile DTCG JSON tokens to CSS:

```bash
npm run tokens:build
```

This reads `/design-tokens/tokens.json` and `/design-tokens/tokens-dark.json`, resolves all aliases, and generates `/public/css/tokens.css` with CSS custom properties.

### Validating Tokens
Ensure tokens are DTCG-compliant:

```bash
npm run tokens:validate
```

Checks for:
- Invalid alias references
- Missing required properties
- Invalid token types
- Circular dependencies
- Naming convention consistency

### Analyzing Token Usage
Scan the codebase for token usage (coming soon):

```bash
npm run tokens:analyze
```

### Watch Mode
Auto-rebuild tokens when files change:

```bash
npm run tokens:watch
```

## Token Statistics

- **Total tokens**: 140 (130 light mode + 10 dark mode)
- **Color tokens**: 80 (70 primitive + 10 semantic + 10 dark mode)
- **Typography tokens**: 21 (3 font families + 8 sizes + 4 weights + 3 line heights + 3 groups)
- **Spacing tokens**: 6
- **Radius tokens**: 6
- **Shadow tokens**: 5
- **Breakpoint tokens**: 5
- **Z-Index tokens**: 5
- **Build time**: ~0.1 seconds
- **Generated CSS**: ~340 lines

## Benefits

- **DTCG Compliance**: Industry-standard format for portability and tooling support
- **Consistency**: Ensures visual consistency across all products
- **Scalability**: Easy to update design decisions globally via semantic tokens
- **Platform-agnostic**: Transform to CSS, JSON, iOS, Android, or any platform
- **Type Safety**: Explicit token types prevent invalid values
- **Accessibility**: Built-in WCAG-compliant color contrasts
- **Dark Mode Ready**: First-class dark mode support with semantic overrides
- **Alias Resolution**: Reference tokens from other tokens for DRY principles
- **Validation**: Automated checks ensure token integrity

## What's Next?

- [Explore all color tokens](/design-system/tokens/colors) with visual swatches
- [Browse typography tokens](/design-system/tokens/typography) with live examples
- [View spacing tokens](/design-system/tokens/spacing) in context
- [Interactive token explorer](/design-system/tokens/explorer) to search and copy tokens
