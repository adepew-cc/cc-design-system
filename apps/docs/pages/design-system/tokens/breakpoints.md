---
layout: layouts/base.njk
title: Breakpoint Tokens
description: Explore all 5 responsive breakpoint tokens for building adaptive layouts across devices.
permalink: /design-system/tokens/breakpoints/
---

# Breakpoint Tokens

Our breakpoint system provides **5 breakpoint tokens** for creating responsive designs that adapt across devices. All values use `em` units for better accessibility with browser zoom.

## Breakpoint Scale

The breakpoint scale covers common device sizes from mobile to large desktop displays.

<div style="margin: 2rem 0; display: grid; gap: 1.5rem;">
  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Extra Small</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-breakpoint-xs</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">576px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: 60px; height: 60px; background: linear-gradient(135deg, var(--mantine-color-blue-1), var(--mantine-color-blue-3)); border-radius: 4px; border: 1px solid var(--mantine-color-blue-4); flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--mantine-color-blue-6);">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
          <line x1="12" y1="18" x2="12.01" y2="18"></line>
        </svg>
      </div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">36em</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Large phones, small tablets in portrait mode</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Small</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-breakpoint-sm</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">768px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: 60px; height: 60px; background: linear-gradient(135deg, var(--mantine-color-blue-1), var(--mantine-color-blue-3)); border-radius: 4px; border: 1px solid var(--mantine-color-blue-4); flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
        <svg width="32" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--mantine-color-blue-6);">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      </div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">48em</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Tablets in portrait, small laptops</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Medium</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-breakpoint-md</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">992px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: 60px; height: 60px; background: linear-gradient(135deg, var(--mantine-color-blue-1), var(--mantine-color-blue-3)); border-radius: 4px; border: 1px solid var(--mantine-color-blue-4); flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
        <svg width="32" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--mantine-color-blue-6);">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      </div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">62em</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Tablets in landscape, standard laptops</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Large</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-breakpoint-lg</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">1200px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: 60px; height: 60px; background: linear-gradient(135deg, var(--mantine-color-blue-1), var(--mantine-color-blue-3)); border-radius: 4px; border: 1px solid var(--mantine-color-blue-4); flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
        <svg width="36" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--mantine-color-blue-6);">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      </div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">75em</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Desktop monitors, large laptops</div>
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Extra Large</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-breakpoint-xl</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">1408px</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <div style="width: 60px; height: 60px; background: linear-gradient(135deg, var(--mantine-color-blue-1), var(--mantine-color-blue-3)); border-radius: 4px; border: 1px solid var(--mantine-color-blue-4); flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
        <svg width="40" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--mantine-color-blue-6);">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      </div>
      <div style="flex: 1;">
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-8); margin-bottom: 0.25rem;">88em</div>
        <div style="font-size: 0.875rem; color: var(--mantine-color-gray-6);">Large desktop monitors, wide displays</div>
      </div>
    </div>
  </div>
</div>

## Mobile-First Approach

Our breakpoints follow a **mobile-first** design philosophy. Start with mobile styles, then progressively enhance for larger screens.

```css
/* Mobile styles (default, < 576px) */
.container {
  padding: var(--mantine-spacing-md);
  font-size: var(--mantine-font-size-sm);
}

/* Small screens and up (≥ 576px) */
@media (min-width: 36em) {
  .container {
    padding: var(--mantine-spacing-lg);
  }
}

/* Medium screens and up (≥ 992px) */
@media (min-width: 62em) {
  .container {
    padding: var(--mantine-spacing-xl);
    font-size: var(--mantine-font-size-md);
  }
}

/* Large screens and up (≥ 1200px) */
@media (min-width: 75em) {
  .container {
    max-width: 1140px;
    margin: 0 auto;
  }
}
```

## Why Em Units?

Breakpoints use `em` units instead of pixels for better accessibility:

- **Respects User Preferences**: Scales with browser font size settings
- **Accessibility**: Users who increase browser font size get appropriately adjusted layouts
- **Consistency**: 1em = 16px (browser default), making calculations straightforward

### Conversion Reference

| Token | Em Value | Pixel Equivalent |
|-------|----------|------------------|
| xs | 36em | 576px |
| sm | 48em | 768px |
| md | 62em | 992px |
| lg | 75em | 1200px |
| xl | 88em | 1408px |

## Usage Examples

### Responsive Grid

```css
.grid {
  display: grid;
  gap: var(--mantine-spacing-md);
  grid-template-columns: 1fr; /* Mobile: single column */
}

/* Tablet and up: 2 columns */
@media (min-width: 48em) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop and up: 3 columns */
@media (min-width: 62em) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Large desktop: 4 columns */
@media (min-width: 75em) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

### Responsive Typography

```css
.heading {
  font-size: var(--mantine-font-size-2xl); /* Mobile: 24px */
  line-height: var(--mantine-line-height-tight);
}

/* Tablet and up */
@media (min-width: 48em) {
  .heading {
    font-size: var(--mantine-font-size-3xl); /* 30px */
  }
}

/* Desktop and up */
@media (min-width: 62em) {
  .heading {
    font-size: var(--mantine-font-size-4xl); /* 36px */
  }
}
```

### Responsive Spacing

```css
.section {
  padding: var(--mantine-spacing-md) 0; /* Mobile */
}

@media (min-width: 48em) {
  .section {
    padding: var(--mantine-spacing-lg) 0; /* Tablet */
  }
}

@media (min-width: 62em) {
  .section {
    padding: var(--mantine-spacing-xl) 0; /* Desktop */
  }
}

@media (min-width: 75em) {
  .section {
    padding: var(--mantine-spacing-2xl) 0; /* Large desktop */
  }
}
```

## Container Widths

Common container max-widths at each breakpoint:

```css
.container {
  width: 100%;
  margin: 0 auto;
  padding: 0 var(--mantine-spacing-md);
}

@media (min-width: 36em) {
  .container {
    max-width: 540px;
  }
}

@media (min-width: 48em) {
  .container {
    max-width: 720px;
  }
}

@media (min-width: 62em) {
  .container {
    max-width: 960px;
  }
}

@media (min-width: 75em) {
  .container {
    max-width: 1140px;
  }
}

@media (min-width: 88em) {
  .container {
    max-width: 1320px;
  }
}
```

## Common Patterns

### Show/Hide at Breakpoints

```css
/* Hide on mobile, show on tablet+ */
.desktop-only {
  display: none;
}

@media (min-width: 48em) {
  .desktop-only {
    display: block;
  }
}

/* Show on mobile, hide on tablet+ */
.mobile-only {
  display: block;
}

@media (min-width: 48em) {
  .mobile-only {
    display: none;
  }
}
```

### Responsive Navigation

```css
/* Mobile: vertical stack */
.nav {
  display: flex;
  flex-direction: column;
  gap: var(--mantine-spacing-sm);
}

/* Tablet+: horizontal layout */
@media (min-width: 48em) {
  .nav {
    flex-direction: row;
    gap: var(--mantine-spacing-lg);
  }
}
```

## Visual Breakpoint Guide

<div style="margin: 2rem 0; padding: 2rem; background: var(--mantine-color-gray-0); border-radius: 8px;">
  <div style="display: flex; flex-direction: column; gap: 0.5rem;">
    <div style="display: flex; align-items: center; gap: 1rem;">
      <div style="width: 80px; font-size: 0.75rem; font-weight: 600; color: var(--mantine-color-gray-7);">Mobile</div>
      <div style="flex: 1; height: 32px; background: var(--mantine-color-blue-2); border-radius: 4px; display: flex; align-items: center; padding: 0 1rem; font-size: 0.75rem; color: var(--mantine-color-gray-9); position: relative;">
        &lt; 576px
        <div style="position: absolute; right: 0; top: 0; bottom: 0; width: 2px; background: var(--mantine-color-blue-6);"></div>
      </div>
    </div>
    <div style="display: flex; align-items: center; gap: 1rem;">
      <div style="width: 80px; font-size: 0.75rem; font-weight: 600; color: var(--mantine-color-gray-7);">XS</div>
      <div style="flex: 1; height: 32px; background: var(--mantine-color-blue-3); border-radius: 4px; display: flex; align-items: center; padding: 0 1rem; font-size: 0.75rem; color: var(--mantine-color-gray-9); position: relative;">
        ≥ 576px
        <div style="position: absolute; right: 0; top: 0; bottom: 0; width: 2px; background: var(--mantine-color-blue-6);"></div>
      </div>
    </div>
    <div style="display: flex; align-items: center; gap: 1rem;">
      <div style="width: 80px; font-size: 0.75rem; font-weight: 600; color: var(--mantine-color-gray-7);">SM</div>
      <div style="flex: 1; height: 32px; background: var(--mantine-color-blue-4); border-radius: 4px; display: flex; align-items: center; padding: 0 1rem; font-size: 0.75rem; color: white; position: relative;">
        ≥ 768px
        <div style="position: absolute; right: 0; top: 0; bottom: 0; width: 2px; background: var(--mantine-color-blue-6);"></div>
      </div>
    </div>
    <div style="display: flex; align-items: center; gap: 1rem;">
      <div style="width: 80px; font-size: 0.75rem; font-weight: 600; color: var(--mantine-color-gray-7);">MD</div>
      <div style="flex: 1; height: 32px; background: var(--mantine-color-blue-5); border-radius: 4px; display: flex; align-items: center; padding: 0 1rem; font-size: 0.75rem; color: white; position: relative;">
        ≥ 992px
        <div style="position: absolute; right: 0; top: 0; bottom: 0; width: 2px; background: var(--mantine-color-blue-6);"></div>
      </div>
    </div>
    <div style="display: flex; align-items: center; gap: 1rem;">
      <div style="width: 80px; font-size: 0.75rem; font-weight: 600; color: var(--mantine-color-gray-7);">LG</div>
      <div style="flex: 1; height: 32px; background: var(--mantine-color-blue-6); border-radius: 4px; display: flex; align-items: center; padding: 0 1rem; font-size: 0.75rem; color: white; position: relative;">
        ≥ 1200px
        <div style="position: absolute; right: 0; top: 0; bottom: 0; width: 2px; background: var(--mantine-color-blue-6);"></div>
      </div>
    </div>
    <div style="display: flex; align-items: center; gap: 1rem;">
      <div style="width: 80px; font-size: 0.75rem; font-weight: 600; color: var(--mantine-color-gray-7);">XL</div>
      <div style="flex: 1; height: 32px; background: var(--mantine-color-blue-7); border-radius: 4px; display: flex; align-items: center; padding: 0 1rem; font-size: 0.75rem; color: white;">
        ≥ 1408px
      </div>
    </div>
  </div>
</div>

## Best Practices

### Do's

- ✅ Use mobile-first media queries (`min-width`)
- ✅ Design for the smallest screen first
- ✅ Test on actual devices, not just browser resize
- ✅ Use the defined breakpoints consistently
- ✅ Consider touch interfaces at smaller breakpoints

### Don'ts

- ❌ Don't use pixel values directly (use em units)
- ❌ Don't create custom breakpoints unless absolutely necessary
- ❌ Don't assume viewport size equals device type
- ❌ Don't hide critical content on mobile
- ❌ Don't test only on desktop

## Accessibility Considerations

- **Zoom Support**: Em-based breakpoints respect browser zoom levels
- **Text Scaling**: Layouts adapt when users increase font size
- **Touch Targets**: Ensure 44x44px minimum on touch devices (< 768px)
- **Orientation**: Consider both portrait and landscape modes

## Related Tokens

- [Spacing Tokens](/design-system/tokens/spacing) - Responsive spacing adjustments
- [Typography Tokens](/design-system/tokens/typography) - Responsive font sizes
- [Design Tokens Overview](/design-system/design-tokens) - Complete token system

## Quick Reference

| Breakpoint | Token | Em | Pixels | Device |
|------------|-------|-----|--------|--------|
| **XS** | `--mantine-breakpoint-xs` | 36em | 576px | Large phones |
| **SM** | `--mantine-breakpoint-sm` | 48em | 768px | Tablets (portrait) |
| **MD** | `--mantine-breakpoint-md` | 62em | 992px | Tablets (landscape) |
| **LG** | `--mantine-breakpoint-lg` | 75em | 1200px | Desktop |
| **XL** | `--mantine-breakpoint-xl` | 88em | 1408px | Large desktop |
