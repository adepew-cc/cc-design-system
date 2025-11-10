---
layout: layouts/base.njk
title: Spacing Tokens
description: Explore all 6 spacing tokens for consistent layouts and component spacing across the design system.
permalink: /design-system/tokens/spacing/
---

# Spacing Tokens

Our spacing system provides **6 spacing tokens** for consistent layouts and component spacing. All values use rem units for scalability and accessibility.

<div style="margin: 2rem 0; padding: 1.5rem; background: var(--mantine-color-yellow-0); border-left: 4px solid var(--mantine-color-warning); border-radius: 6px;">
  <div style="display: flex; align-items: start; gap: 1rem;">
    <div style="font-size: 1.5rem; flex-shrink: 0;">⚠️</div>
    <div>
      <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Future Change: 8-Point Grid System</div>
      <div style="font-size: 0.875rem; color: var(--mantine-color-gray-8); line-height: 1.5;">
        These spacing values are planned to change to align with an <strong>8-point grid system</strong> (8px, 16px, 24px, 32px, 40px, 48px). This will improve consistency with modern design practices and make spacing calculations more predictable. Existing code using these tokens will continue to work as the variable names will remain the same.
      </div>
    </div>
  </div>
</div>

## Spacing Scale

The spacing scale follows a progressive system from 10px to 48px, providing flexibility for various layout needs.

<div style="margin: 2rem 0; display: grid; gap: 1.5rem;">
  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Extra Small</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-spacing-xs</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">10px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: var(--mantine-spacing-xs); height: 60px; background: linear-gradient(135deg, var(--mantine-color-blue-1), var(--mantine-color-blue-3)); border-radius: 4px; border: 1px solid var(--mantine-color-blue-4);"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">0.625rem</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Tight spacing, small gaps between icons and text</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Small</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-spacing-sm</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">12px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: var(--mantine-spacing-sm); height: 60px; background: linear-gradient(135deg, var(--mantine-color-blue-1), var(--mantine-color-blue-3)); border-radius: 4px; border: 1px solid var(--mantine-color-blue-4);"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">0.75rem</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Compact spacing, dense UI layouts</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Medium</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-spacing-md</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">16px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: var(--mantine-spacing-md); height: 60px; background: linear-gradient(135deg, var(--mantine-color-blue-1), var(--mantine-color-blue-3)); border-radius: 4px; border: 1px solid var(--mantine-color-blue-4);"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">1rem</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Default spacing, most common use case</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Large</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-spacing-lg</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">20px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: var(--mantine-spacing-lg); height: 60px; background: linear-gradient(135deg, var(--mantine-color-blue-1), var(--mantine-color-blue-3)); border-radius: 4px; border: 1px solid var(--mantine-color-blue-4);"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">1.25rem</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Comfortable spacing, section gaps</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Extra Large</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-spacing-xl</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">32px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: var(--mantine-spacing-xl); height: 60px; background: linear-gradient(135deg, var(--mantine-color-blue-1), var(--mantine-color-blue-3)); border-radius: 4px; border: 1px solid var(--mantine-color-blue-4);"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">2rem</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Large gaps, major layout sections</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">2X Extra Large</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-spacing-2xl</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">48px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: var(--mantine-spacing-2xl); height: 60px; background: linear-gradient(135deg, var(--mantine-color-blue-1), var(--mantine-color-blue-3)); border-radius: 4px; border: 1px solid var(--mantine-color-blue-4);"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">3rem</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Very large gaps, hero sections, page-level spacing</div>
      </div>
    </div>
  </div>
</div>

## Usage Guidelines

### When to Use Each Size

- **xs (10px)**: Icon-text gaps, badge padding, very tight layouts
- **sm (12px)**: Compact buttons, dense tables, form field gaps
- **md (16px)**: Default component spacing, card padding, general layouts
- **lg (20px)**: Section spacing, comfortable card padding
- **xl (32px)**: Page section gaps, container spacing
- **2xl (48px)**: Hero sections, major page divisions, ample whitespace

## Usage Examples

### In CSS

```css
/* Component spacing */
.card {
  padding: var(--mantine-spacing-md);
  margin-bottom: var(--mantine-spacing-lg);
}

/* Layout gaps */
.section {
  padding-top: var(--mantine-spacing-xl);
  padding-bottom: var(--mantine-spacing-xl);
  gap: var(--mantine-spacing-md);
}

/* Compact UI */
.toolbar {
  gap: var(--mantine-spacing-xs);
  padding: var(--mantine-spacing-sm);
}
```

### Spacing Stack Example

<div style="margin: 2rem 0; padding: 2rem; background: var(--mantine-color-gray-0); border-radius: 8px; border: 1px solid var(--mantine-color-gray-3);">
  <div style="background: var(--mantine-color-blue-1); padding: var(--mantine-spacing-xs); border-radius: 4px; margin-bottom: var(--mantine-spacing-xs);">
    <span style="font-size: 0.875rem; color: var(--mantine-color-gray-9);">xs spacing (10px gap below)</span>
  </div>
  <div style="background: var(--mantine-color-blue-1); padding: var(--mantine-spacing-sm); border-radius: 4px; margin-bottom: var(--mantine-spacing-sm);">
    <span style="font-size: 0.875rem; color: var(--mantine-color-gray-9);">sm spacing (12px gap below)</span>
  </div>
  <div style="background: var(--mantine-color-blue-1); padding: var(--mantine-spacing-md); border-radius: 4px; margin-bottom: var(--mantine-spacing-md);">
    <span style="font-size: 0.875rem; color: var(--mantine-color-gray-9);">md spacing (16px gap below)</span>
  </div>
  <div style="background: var(--mantine-color-blue-1); padding: var(--mantine-spacing-lg); border-radius: 4px; margin-bottom: var(--mantine-spacing-lg);">
    <span style="font-size: 0.875rem; color: var(--mantine-color-gray-9);">lg spacing (20px gap below)</span>
  </div>
  <div style="background: var(--mantine-color-blue-1); padding: var(--mantine-spacing-xl); border-radius: 4px;">
    <span style="font-size: 0.875rem; color: var(--mantine-color-gray-9);">xl spacing (no gap - last item)</span>
  </div>
</div>

## Responsive Spacing

Spacing tokens can be adjusted at different breakpoints for responsive designs:

```css
/* Mobile: tighter spacing */
.container {
  padding: var(--mantine-spacing-md);
  gap: var(--mantine-spacing-sm);
}

/* Tablet and up: more generous spacing */
@media (min-width: 768px) {
  .container {
    padding: var(--mantine-spacing-lg);
    gap: var(--mantine-spacing-md);
  }
}

/* Desktop: maximum breathing room */
@media (min-width: 1200px) {
  .container {
    padding: var(--mantine-spacing-xl);
    gap: var(--mantine-spacing-lg);
  }
}
```

## Accessibility Considerations

- **Touch Targets**: Use at least `spacing-md` (16px) for touch-friendly spacing
- **Reading Comfort**: Larger spacing (`lg` or `xl`) improves readability for dense content
- **Visual Hierarchy**: Consistent spacing helps establish clear content relationships
- **Responsive**: Adjust spacing for different screen sizes to maintain usability

## Design Principles

### Consistency
Use spacing tokens instead of arbitrary pixel values to maintain visual harmony across the entire application.

### Progressive Scale
The spacing scale increases progressively, making it easy to create visual rhythm and hierarchy.

### Flexibility
Six size options provide enough granularity for most spacing needs without overwhelming choice.

## Related Tokens

- [Typography Tokens](/design-system/tokens/typography) - Font sizes and spacing work together
- [Radius Tokens](/design-system/tokens/radius) - Corner rounding complements spacing
- [Design Tokens Overview](/design-system/design-tokens) - Complete token system

## Quick Reference

| Token | Value | Pixels | Use Case |
|-------|-------|--------|----------|
| `--mantine-spacing-xs` | 0.625rem | 10px | Icon gaps, badges |
| `--mantine-spacing-sm` | 0.75rem | 12px | Compact layouts |
| `--mantine-spacing-md` | 1rem | 16px | Default spacing |
| `--mantine-spacing-lg` | 1.25rem | 20px | Section gaps |
| `--mantine-spacing-xl` | 2rem | 32px | Major divisions |
| `--mantine-spacing-2xl` | 3rem | 48px | Hero sections |
