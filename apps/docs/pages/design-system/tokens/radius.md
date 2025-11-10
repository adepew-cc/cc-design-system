---
layout: layouts/base.njk
title: Radius Tokens
description: Explore all 7 radius tokens for consistent border rounding across the design system.
permalink: /design-system/tokens/radius/
---

# Radius Tokens

Our radius system provides **7 radius tokens** for consistent border rounding across components. Values range from subtle 2px corners to fully rounded pills.

## Radius Scale

The radius scale provides flexibility from sharp to fully rounded corners.

<div style="margin: 2rem 0; display: grid; gap: 1.5rem;">
  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Extra Small</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-radius-xs</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">2px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: 100px; height: 100px; background: linear-gradient(135deg, var(--mantine-color-blue-2), var(--mantine-color-blue-5)); border-radius: var(--mantine-radius-xs); border: 2px solid var(--mantine-color-blue-6); flex-shrink: 0;"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">0.125rem</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Subtle rounding, barely noticeable, sharp modern look</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Small</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-radius-sm</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">4px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: 100px; height: 100px; background: linear-gradient(135deg, var(--mantine-color-blue-2), var(--mantine-color-blue-5)); border-radius: var(--mantine-radius-sm); border: 2px solid var(--mantine-color-blue-6); flex-shrink: 0;"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">0.25rem</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Gentle rounding, compact buttons, input fields</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Medium (Default)</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-radius-md</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">8px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: 100px; height: 100px; background: linear-gradient(135deg, var(--mantine-color-blue-2), var(--mantine-color-blue-5)); border-radius: var(--mantine-radius-md); border: 2px solid var(--mantine-color-blue-6); flex-shrink: 0;"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">0.5rem</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Default rounding, most components, cards, modals</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Large</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-radius-lg</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">16px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: 100px; height: 100px; background: linear-gradient(135deg, var(--mantine-color-blue-2), var(--mantine-color-blue-5)); border-radius: var(--mantine-radius-lg); border: 2px solid var(--mantine-color-blue-6); flex-shrink: 0;"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">1rem</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Prominent rounding, large cards, hero sections</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Extra Large</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-radius-xl</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">32px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: 100px; height: 100px; background: linear-gradient(135deg, var(--mantine-color-blue-2), var(--mantine-color-blue-5)); border-radius: var(--mantine-radius-xl); border: 2px solid var(--mantine-color-blue-6); flex-shrink: 0;"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">2rem</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Very soft corners, decorative elements, images</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Full (Pill)</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-radius-full</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">9999px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: 100px; height: 100px; background: linear-gradient(135deg, var(--mantine-color-blue-2), var(--mantine-color-blue-5)); border-radius: var(--mantine-radius-full); border: 2px solid var(--mantine-color-blue-6); flex-shrink: 0;"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">9999px</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Fully rounded, pills, badges, avatars, circular buttons</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Default</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-radius-default</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">8px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: 100px; height: 100px; background: linear-gradient(135deg, var(--mantine-color-blue-2), var(--mantine-color-blue-5)); border-radius: var(--mantine-radius-default); border: 2px solid var(--mantine-color-blue-6); flex-shrink: 0;"></div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">0.5rem (aliases radius-md)</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Convenience alias for the most common radius value</div>
      </div>
    </div>
  </div>
</div>

## Usage Guidelines

### When to Use Each Size

- **xs (2px)**: Subtle touch, modern minimal interfaces, table cells
- **sm (4px)**: Small buttons, input fields, compact UI elements
- **md (8px)**: Default for most components - cards, buttons, inputs, modals
- **lg (16px)**: Large cards, feature boxes, prominent sections
- **xl (32px)**: Hero elements, decorative containers, image overlays
- **full (9999px)**: Pills, badges, avatars, fully circular elements
- **default (8px)**: Alias for radius-md, use when you want the standard rounding

## Usage Examples

### In CSS

```css
/* Standard button */
.button {
  border-radius: var(--mantine-radius-md);
}

/* Pill button */
.button-pill {
  border-radius: var(--mantine-radius-full);
  padding: 0.5rem 1.5rem;
}

/* Card with rounded corners */
.card {
  border-radius: var(--mantine-radius-lg);
  overflow: hidden; /* Clip content to rounded corners */
}

/* Avatar */
.avatar {
  border-radius: var(--mantine-radius-full);
  width: 48px;
  height: 48px;
}

/* Input field */
.input {
  border-radius: var(--mantine-radius-sm);
  padding: 0.5rem 0.75rem;
}
```

## Visual Examples

### Button Variations

<div style="margin: 2rem 0; padding: 2rem; background: var(--mantine-color-gray-0); border-radius: 8px; display: flex; flex-wrap: wrap; gap: 1rem; align-items: center;">
  <button style="padding: 0.75rem 1.5rem; background: var(--mantine-color-primary); color: white; border: none; border-radius: var(--mantine-radius-xs); cursor: pointer; font-weight: 500;">
    XS Radius
  </button>
  <button style="padding: 0.75rem 1.5rem; background: var(--mantine-color-primary); color: white; border: none; border-radius: var(--mantine-radius-sm); cursor: pointer; font-weight: 500;">
    SM Radius
  </button>
  <button style="padding: 0.75rem 1.5rem; background: var(--mantine-color-primary); color: white; border: none; border-radius: var(--mantine-radius-md); cursor: pointer; font-weight: 500;">
    MD Radius (Default)
  </button>
  <button style="padding: 0.75rem 1.5rem; background: var(--mantine-color-primary); color: white; border: none; border-radius: var(--mantine-radius-lg); cursor: pointer; font-weight: 500;">
    LG Radius
  </button>
  <button style="padding: 0.75rem 2rem; background: var(--mantine-color-primary); color: white; border: none; border-radius: var(--mantine-radius-full); cursor: pointer; font-weight: 500;">
    Pill Button
  </button>
</div>

### Cards with Different Radius

<div style="margin: 2rem 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
  <div style="padding: 1.5rem; background: white; border: 1px solid var(--mantine-color-gray-3); border-radius: var(--mantine-radius-sm);">
    <div style="font-weight: 600; margin-bottom: 0.5rem;">Small Radius</div>
    <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">radius-sm (4px)</div>
  </div>
  <div style="padding: 1.5rem; background: white; border: 1px solid var(--mantine-color-gray-3); border-radius: var(--mantine-radius-md);">
    <div style="font-weight: 600; margin-bottom: 0.5rem;">Medium Radius</div>
    <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">radius-md (8px)</div>
  </div>
  <div style="padding: 1.5rem; background: white; border: 1px solid var(--mantine-color-gray-3); border-radius: var(--mantine-radius-lg);">
    <div style="font-weight: 600; margin-bottom: 0.5rem;">Large Radius</div>
    <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">radius-lg (16px)</div>
  </div>
</div>

### Badges and Pills

<div style="margin: 2rem 0; padding: 2rem; background: var(--mantine-color-gray-0); border-radius: 8px; display: flex; flex-wrap: wrap; gap: 1rem; align-items: center;">
  <span style="display: inline-block; padding: 0.25rem 0.75rem; background: var(--mantine-color-blue-1); color: var(--mantine-color-blue-9); border-radius: var(--mantine-radius-sm); font-size: 0.875rem; font-weight: 500;">
    SM Badge
  </span>
  <span style="display: inline-block; padding: 0.25rem 0.75rem; background: var(--mantine-color-green-1); color: var(--mantine-color-green-9); border-radius: var(--mantine-radius-md); font-size: 0.875rem; font-weight: 500;">
    MD Badge
  </span>
  <span style="display: inline-block; padding: 0.25rem 0.75rem; background: var(--mantine-color-orange-1); color: var(--mantine-color-orange-9); border-radius: var(--mantine-radius-full); font-size: 0.875rem; font-weight: 500;">
    Pill Badge
  </span>
  <span style="display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; background: var(--mantine-color-red-6); color: white; border-radius: var(--mantine-radius-full); font-size: 0.875rem; font-weight: 600;">
    99+
  </span>
</div>

## Design Principles

### Consistency
Use radius tokens instead of arbitrary values to maintain visual harmony across the application.

### Purpose-Driven
Match the radius to the component's purpose:
- **Functional elements** (buttons, inputs): sm or md
- **Content containers** (cards): md or lg
- **Decorative elements**: lg or xl
- **Identity elements** (avatars, badges): full

### Avoid Over-Rounding
While large radius values can be appealing, use them purposefully. Over-rounded interfaces can look cartoonish.

## Accessibility Considerations

- **Focus States**: Rounded corners should not obscure focus indicators
- **Content Clipping**: Use `overflow: hidden` when needed to prevent content from extending beyond rounded corners
- **Touch Targets**: Radius doesn't affect touch target size - ensure minimum 44x44px for interactive elements

## Related Tokens

- [Spacing Tokens](/design-system/tokens/spacing) - Padding and margins work with radius
- [Shadow Tokens](/design-system/tokens/shadow) - Shadows enhance rounded corners
- [Design Tokens Overview](/design-system/design-tokens) - Complete token system

## Quick Reference

| Token | Value | Pixels | Use Case |
|-------|-------|--------|----------|
| `--mantine-radius-xs` | 0.125rem | 2px | Subtle, minimal |
| `--mantine-radius-sm` | 0.25rem | 4px | Compact UI |
| `--mantine-radius-md` | 0.5rem | 8px | Default (most components) |
| `--mantine-radius-lg` | 1rem | 16px | Large containers |
| `--mantine-radius-xl` | 2rem | 32px | Decorative |
| `--mantine-radius-full` | 9999px | ∞ | Pills, circles |
| `--mantine-radius-default` | 0.5rem | 8px | Alias for md |
