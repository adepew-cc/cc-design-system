---
layout: layouts/base.njk
title: Shadow Tokens
description: Explore all 5 shadow tokens for creating depth and elevation in the design system.
permalink: /design-system/tokens/shadow/
---

# Shadow Tokens

Our shadow system provides **5 shadow tokens** to create depth and visual hierarchy through elevation. Shadows help establish spatial relationships and draw attention to interactive elements.

## Shadow Scale

The shadow scale progresses from subtle to dramatic, creating increasing levels of elevation.

<div style="margin: 2rem 0; display: grid; gap: 2rem;">
  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1.5rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Extra Small</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-shadow-xs</div>
      </div>
    </div>
    <div style="display: flex; gap: 2rem; align-items: center; justify-content: center; padding: 2rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
      <div style="width: 120px; height: 120px; background: white; border-radius: 8px; box-shadow: var(--mantine-shadow-xs); display: flex; align-items: center; justify-content: center; font-size: 0.875rem; color: var(--mantine-color-gray-6); text-align: center;">
        XS Shadow<br>Subtle
      </div>
    </div>
    <div style="margin-top: 1rem; font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      0px 1px 3px 0px rgba(0, 0, 0, 0.03)
    </div>
    <div style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">
      Barely visible, hover states, subtle depth
    </div>
  </div>

  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1.5rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Small</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-shadow-sm</div>
      </div>
    </div>
    <div style="display: flex; gap: 2rem; align-items: center; justify-content: center; padding: 2rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
      <div style="width: 120px; height: 120px; background: white; border-radius: 8px; box-shadow: var(--mantine-shadow-sm); display: flex; align-items: center; justify-content: center; font-size: 0.875rem; color: var(--mantine-color-gray-6); text-align: center;">
        SM Shadow<br>Light
      </div>
    </div>
    <div style="margin-top: 1rem; font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      0px 1px 3px 0px rgba(0, 0, 0, 0.1)
    </div>
    <div style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">
      Gentle lift, buttons, small cards, dropdowns
    </div>
  </div>

  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1.5rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Medium (Default)</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-shadow-md</div>
      </div>
    </div>
    <div style="display: flex; gap: 2rem; align-items: center; justify-content: center; padding: 2rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
      <div style="width: 120px; height: 120px; background: white; border-radius: 8px; box-shadow: var(--mantine-shadow-md); display: flex; align-items: center; justify-content: center; font-size: 0.875rem; color: var(--mantine-color-gray-6); text-align: center;">
        MD Shadow<br>Default
      </div>
    </div>
    <div style="margin-top: 1rem; font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      0px 4px 12px 0px rgba(0, 0, 0, 0.1)
    </div>
    <div style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">
      Standard elevation, cards, panels, most elevated content
    </div>
  </div>

  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1.5rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Large</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-shadow-lg</div>
      </div>
    </div>
    <div style="display: flex; gap: 2rem; align-items: center; justify-content: center; padding: 2rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
      <div style="width: 120px; height: 120px; background: white; border-radius: 8px; box-shadow: var(--mantine-shadow-lg); display: flex; align-items: center; justify-content: center; font-size: 0.875rem; color: var(--mantine-color-gray-6); text-align: center;">
        LG Shadow<br>Prominent
      </div>
    </div>
    <div style="margin-top: 1rem; font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      0px 10px 25px 0px rgba(0, 0, 0, 0.15)
    </div>
    <div style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">
      High elevation, popovers, floating menus, tooltips
    </div>
  </div>

  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1.5rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Extra Large</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-shadow-xl</div>
      </div>
    </div>
    <div style="display: flex; gap: 2rem; align-items: center; justify-content: center; padding: 2rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
      <div style="width: 120px; height: 120px; background: white; border-radius: 8px; box-shadow: var(--mantine-shadow-xl); display: flex; align-items: center; justify-content: center; font-size: 0.875rem; color: var(--mantine-color-gray-6); text-align: center;">
        XL Shadow<br>Dramatic
      </div>
    </div>
    <div style="margin-top: 1rem; font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      0px 20px 40px 0px rgba(0, 0, 0, 0.2)
    </div>
    <div style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">
      Maximum elevation, modals, dialogs, important overlays
    </div>
  </div>
</div>

## Usage Guidelines

### Elevation Hierarchy

Shadows create a visual z-axis, establishing depth and layering:

1. **Background** (no shadow) - Page background, base layer
2. **XS Shadow** - Barely elevated, hover states
3. **SM Shadow** - Slightly elevated, buttons, small cards
4. **MD Shadow** - Standard elevation, content cards, panels
5. **LG Shadow** - Floating elements, dropdowns, popovers
6. **XL Shadow** - Top layer, modals, important dialogs

### When to Use Each Shadow

- **xs**: Subtle hover effects, very light elevation
- **sm**: Buttons, badges, small interactive elements
- **md**: Default for cards, panels, content containers
- **lg**: Floating menus, popovers, contextual overlays
- **xl**: Modal dialogs, alerts, critical overlays

## Usage Examples

### In CSS

```css
/* Card with default elevation */
.card {
  box-shadow: var(--mantine-shadow-md);
  border-radius: var(--mantine-radius-md);
}

/* Button with subtle shadow */
.button {
  box-shadow: var(--mantine-shadow-sm);
}

/* Button hover state */
.button:hover {
  box-shadow: var(--mantine-shadow-md);
}

/* Modal with maximum elevation */
.modal {
  box-shadow: var(--mantine-shadow-xl);
  border-radius: var(--mantine-radius-lg);
}

/* Dropdown menu */
.dropdown {
  box-shadow: var(--mantine-shadow-lg);
  border-radius: var(--mantine-radius-md);
}
```

## Interactive Examples

### Elevation Comparison

<div style="margin: 2rem 0; padding: 3rem 2rem; background: var(--mantine-color-gray-0); border-radius: 8px;">
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 2rem; align-items: end;">
    <div style="text-align: center;">
      <div style="width: 100px; height: 100px; background: white; border-radius: 8px; box-shadow: var(--mantine-shadow-xs); margin: 0 auto 1rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
        XS
      </div>
      <div style="font-size: 0.75rem; color: var(--mantine-color-gray-7);">Extra Small</div>
    </div>
    <div style="text-align: center;">
      <div style="width: 100px; height: 100px; background: white; border-radius: 8px; box-shadow: var(--mantine-shadow-sm); margin: 0 auto 1rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
        SM
      </div>
      <div style="font-size: 0.75rem; color: var(--mantine-color-gray-7);">Small</div>
    </div>
    <div style="text-align: center;">
      <div style="width: 100px; height: 100px; background: white; border-radius: 8px; box-shadow: var(--mantine-shadow-md); margin: 0 auto 1rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
        MD
      </div>
      <div style="font-size: 0.75rem; color: var(--mantine-color-gray-7);">Medium</div>
    </div>
    <div style="text-align: center;">
      <div style="width: 100px; height: 100px; background: white; border-radius: 8px; box-shadow: var(--mantine-shadow-lg); margin: 0 auto 1rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
        LG
      </div>
      <div style="font-size: 0.75rem; color: var(--mantine-color-gray-7);">Large</div>
    </div>
    <div style="text-align: center;">
      <div style="width: 100px; height: 100px; background: white; border-radius: 8px; box-shadow: var(--mantine-shadow-xl); margin: 0 auto 1rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
        XL
      </div>
      <div style="font-size: 0.75rem; color: var(--mantine-color-gray-7);">Extra Large</div>
    </div>
  </div>
</div>

### Card Examples

<div style="margin: 2rem 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem;">
  <div style="padding: 1.5rem; background: white; border-radius: var(--mantine-radius-md); box-shadow: var(--mantine-shadow-sm);">
    <div style="font-weight: 600; margin-bottom: 0.75rem; color: var(--mantine-color-gray-9);">Small Shadow Card</div>
    <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6); line-height: 1.5;">
      Gentle elevation, perfect for secondary content or less prominent cards.
    </div>
  </div>

  <div style="padding: 1.5rem; background: white; border-radius: var(--mantine-radius-md); box-shadow: var(--mantine-shadow-md);">
    <div style="font-weight: 600; margin-bottom: 0.75rem; color: var(--mantine-color-gray-9);">Medium Shadow Card</div>
    <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6); line-height: 1.5;">
      Standard elevation, ideal for most content cards and primary UI elements.
    </div>
  </div>

  <div style="padding: 1.5rem; background: white; border-radius: var(--mantine-radius-md); box-shadow: var(--mantine-shadow-lg);">
    <div style="font-weight: 600; margin-bottom: 0.75rem; color: var(--mantine-color-gray-9);">Large Shadow Card</div>
    <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6); line-height: 1.5;">
      High elevation, suitable for floating panels and important featured content.
    </div>
  </div>
</div>

## Design Principles

### Purposeful Elevation
Use shadows intentionally to create visual hierarchy. Not every element needs a shadow.

### Consistency
Stick to the defined shadow tokens rather than creating custom shadow values.

### Progressive Enhancement
Shadows should enhance the interface, not overwhelm it. Start with lighter shadows and increase only when needed.

### Context Awareness
Consider the background color when applying shadows. Shadows are most effective on light backgrounds.

## Accessibility Considerations

- **Don't Rely Solely on Shadows**: Use shadows to enhance, not as the only visual indicator
- **Sufficient Contrast**: Ensure content on shadowed elements maintains proper contrast ratios
- **Performance**: Shadows can impact rendering performance - use them judiciously
- **Focus States**: Combine shadows with other focus indicators (borders, outlines)

## Common Patterns

### Hover States
```css
.card {
  box-shadow: var(--mantine-shadow-sm);
  transition: box-shadow 0.2s ease;
}

.card:hover {
  box-shadow: var(--mantine-shadow-md);
}
```

### Layered UI
```css
.page-background {
  background: var(--mantine-color-gray-0);
}

.content-card {
  background: white;
  box-shadow: var(--mantine-shadow-md);
}

.floating-menu {
  background: white;
  box-shadow: var(--mantine-shadow-lg);
}

.modal-overlay {
  background: white;
  box-shadow: var(--mantine-shadow-xl);
}
```

## Related Tokens

- [Radius Tokens](/design-system/tokens/radius) - Rounded corners work well with shadows
- [Spacing Tokens](/design-system/tokens/spacing) - Proper spacing enhances shadow depth
- [Color Tokens](/design-system/tokens/colors) - Background colors affect shadow visibility
- [Design Tokens Overview](/design-system/design-tokens) - Complete token system

## Quick Reference

| Token | Offset | Blur | Spread | Alpha | Use Case |
|-------|--------|------|--------|-------|----------|
| `--mantine-shadow-xs` | 0px 1px | 3px | 0px | 0.03 | Hover states |
| `--mantine-shadow-sm` | 0px 1px | 3px | 0px | 0.1 | Buttons, badges |
| `--mantine-shadow-md` | 0px 4px | 12px | 0px | 0.1 | Cards, panels |
| `--mantine-shadow-lg` | 0px 10px | 25px | 0px | 0.15 | Dropdowns, menus |
| `--mantine-shadow-xl` | 0px 20px | 40px | 0px | 0.2 | Modals, dialogs |
