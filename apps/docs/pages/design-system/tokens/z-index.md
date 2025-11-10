---
layout: layouts/base.njk
title: Z-Index Tokens
description: Explore all 5 z-index tokens for consistent layering and stacking order in the design system.
permalink: /design-system/tokens/z-index/
---

# Z-Index Tokens

Our z-index system provides **5 layering tokens** for consistent stacking order across the application. These tokens ensure proper visual hierarchy for overlays, modals, popovers, and other elevated UI elements.

## Z-Index Scale

The z-index scale follows a progressive system from 100 to 10000, providing clear separation between different UI layers.

<div style="margin: 2rem 0; display: grid; gap: 1.5rem;">
  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">App Layer</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-z-index-app</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">100</div>
    </div>
    <div style="position: relative; height: 80px; background: var(--mantine-color-gray-0); border-radius: 6px; overflow: hidden;">
      <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 60px; background: var(--mantine-color-blue-1); border: 2px solid var(--mantine-color-blue-4); border-radius: 6px; display: flex; align-items: center; justify-content: center; z-index: 1;">
        <span style="font-size: 0.875rem; font-weight: 600; color: var(--mantine-color-gray-9);">Base application layer</span>
      </div>
    </div>
    <div style="margin-top: 0.75rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">Base layer for application UI, sticky headers, fixed navigation</div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Modal Layer</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-z-index-modal</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">200</div>
    </div>
    <div style="position: relative; height: 80px; background: var(--mantine-color-gray-0); border-radius: 6px; overflow: hidden;">
      <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 60px; background: var(--mantine-color-blue-1); border: 2px solid var(--mantine-color-blue-3); border-radius: 6px; z-index: 1;"></div>
      <div style="position: absolute; bottom: 10px; left: 10%; right: 10%; height: 70px; background: var(--mantine-color-indigo-1); border: 2px solid var(--mantine-color-indigo-4); border-radius: 6px; display: flex; align-items: center; justify-content: center; z-index: 2; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
        <span style="font-size: 0.875rem; font-weight: 600; color: var(--mantine-color-gray-9);">Modal dialog</span>
      </div>
    </div>
    <div style="margin-top: 0.75rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">Modal dialogs, drawers, full-screen overlays</div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Popover Layer</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-z-index-popover</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">300</div>
    </div>
    <div style="position: relative; height: 80px; background: var(--mantine-color-gray-0); border-radius: 6px; overflow: hidden;">
      <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 60px; background: var(--mantine-color-blue-1); border: 2px solid var(--mantine-color-blue-3); border-radius: 6px; z-index: 1;"></div>
      <div style="position: absolute; bottom: 10px; left: 10%; right: 10%; height: 70px; background: var(--mantine-color-indigo-1); border: 2px solid var(--mantine-color-indigo-3); border-radius: 6px; z-index: 2;"></div>
      <div style="position: absolute; bottom: 20px; left: 20%; right: 20%; height: 50px; background: var(--mantine-color-violet-1); border: 2px solid var(--mantine-color-violet-4); border-radius: 6px; display: flex; align-items: center; justify-content: center; z-index: 3; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
        <span style="font-size: 0.75rem; font-weight: 600; color: var(--mantine-color-gray-9);">Popover</span>
      </div>
    </div>
    <div style="margin-top: 0.75rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">Popovers, dropdowns, menus, tooltips on modals</div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Overlay Layer</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-z-index-overlay</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">400</div>
    </div>
    <div style="position: relative; height: 80px; background: var(--mantine-color-gray-0); border-radius: 6px; overflow: hidden;">
      <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 60px; background: var(--mantine-color-blue-1); border: 2px solid var(--mantine-color-blue-3); border-radius: 6px; z-index: 1;"></div>
      <div style="position: absolute; inset: 0; background: rgba(0, 0, 0, 0.5); z-index: 2; display: flex; align-items: center; justify-content: center; border-radius: 6px;">
        <span style="font-size: 0.875rem; font-weight: 600; color: white;">Full-screen overlay</span>
      </div>
    </div>
    <div style="margin-top: 0.75rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">Backdrop overlays for modals, loading screens, image lightboxes</div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Maximum Layer</div>
        <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-z-index-max</div>
      </div>
      <div style="font-family: monospace; font-size: 1.25rem; font-weight: 600; color: var(--mantine-color-primary);">10000</div>
    </div>
    <div style="position: relative; height: 80px; background: var(--mantine-color-gray-0); border-radius: 6px; overflow: hidden;">
      <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 60px; background: var(--mantine-color-blue-1); border: 2px solid var(--mantine-color-blue-3); border-radius: 6px; z-index: 1;"></div>
      <div style="position: absolute; inset: 0; background: rgba(0, 0, 0, 0.4); z-index: 2; border-radius: 6px;"></div>
      <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 120px; height: 50px; background: var(--mantine-color-red-6); border-radius: 6px; display: flex; align-items: center; justify-content: center; z-index: 3; box-shadow: 0 8px 24px rgba(0,0,0,0.3);">
        <span style="font-size: 0.75rem; font-weight: 700; color: white;">Critical UI</span>
      </div>
    </div>
    <div style="margin-top: 0.75rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">Critical notifications, system alerts, dev tools, always-on-top elements</div>
  </div>
</div>

## Usage Guidelines

### When to Use Each Layer

- **app (100)**: Fixed headers, sticky navigation, floating action buttons
- **modal (200)**: Modal dialogs, side drawers, sheet overlays
- **popover (300)**: Dropdown menus, tooltips, select options, context menus
- **overlay (400)**: Modal backdrops, loading overlays, lightbox backgrounds
- **max (10000)**: Toast notifications, critical alerts, cookie banners

### Layering Rules

<div style="margin: 2rem 0; padding: 1.5rem; background: var(--mantine-color-blue-0); border-left: 4px solid var(--mantine-color-blue-6); border-radius: 6px;">
  <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">💡 Stacking Order</div>
  <div style="font-size: 0.875rem; color: var(--mantine-color-gray-8); line-height: 1.5;">
    <ol style="margin: 0.5rem 0; padding-left: 1.5rem;">
      <li style="margin-bottom: 0.25rem;">Always use defined z-index tokens instead of arbitrary numbers</li>
      <li style="margin-bottom: 0.25rem;">Layer order: app < modal < popover < overlay < max</li>
      <li style="margin-bottom: 0.25rem;">Modal backdrops should use overlay, modal content uses modal</li>
      <li style="margin-bottom: 0.25rem;">Popovers inside modals will appear correctly (300 > 200)</li>
      <li style="margin-bottom: 0.25rem;">Reserve max for truly critical, always-visible UI</li>
    </ol>
  </div>
</div>

## Usage Examples

### In CSS

```css
/* Fixed header */
.site-header {
  position: fixed;
  top: 0;
  z-index: var(--mantine-z-index-app);
}

/* Modal backdrop */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--mantine-z-index-overlay);
  background: rgba(0, 0, 0, 0.5);
}

/* Modal content */
.modal-content {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: var(--mantine-z-index-modal);
}

/* Dropdown menu */
.dropdown-menu {
  position: absolute;
  z-index: var(--mantine-z-index-popover);
}

/* Toast notification */
.toast-notification {
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: var(--mantine-z-index-max);
}
```

## Visual Hierarchy Example

<div style="margin: 2rem 0; position: relative; height: 300px; background: var(--mantine-color-gray-1); border-radius: 8px; overflow: hidden; border: 1px solid var(--mantine-color-gray-3);">
  <!-- Base layer (app) -->
  <div style="position: absolute; top: 0; left: 0; right: 0; height: 60px; background: var(--mantine-color-blue-6); z-index: 1; display: flex; align-items: center; padding: 0 1.5rem; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
    <span style="font-weight: 600; color: white; font-size: 0.875rem;">Fixed Header (z-index: 100)</span>
  </div>

  <!-- Main content -->
  <div style="position: absolute; top: 80px; left: 1rem; right: 1rem; bottom: 1rem; background: white; border-radius: 6px; padding: 1.5rem; border: 1px solid var(--mantine-color-gray-3);">
    <p style="font-size: 0.875rem; color: var(--mantine-color-gray-7); margin: 0;">Page content below header...</p>
  </div>

  <!-- Modal backdrop (overlay) -->
  <div style="position: absolute; inset: 0; background: rgba(0, 0, 0, 0.5); z-index: 2;"></div>

  <!-- Modal (modal) -->
  <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 280px; background: white; border-radius: 8px; padding: 1.5rem; z-index: 3; box-shadow: 0 8px 24px rgba(0,0,0,0.2);">
    <div style="font-weight: 600; margin-bottom: 0.75rem; color: var(--mantine-color-gray-9); font-size: 0.875rem;">Modal Dialog (z-index: 200)</div>
    <p style="font-size: 0.75rem; color: var(--mantine-color-gray-7); margin: 0 0 0.75rem 0;">This modal appears above the backdrop overlay.</p>
    <div style="position: relative;">
      <button style="padding: 0.5rem 0.75rem; background: var(--mantine-color-blue-6); color: white; border: none; border-radius: 4px; font-size: 0.75rem; cursor: pointer;">Click me</button>
      <!-- Dropdown menu (popover) -->
      <div style="position: absolute; top: 100%; left: 0; margin-top: 0.5rem; background: white; border: 1px solid var(--mantine-color-gray-3); border-radius: 6px; padding: 0.5rem; min-width: 120px; z-index: 4; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
        <div style="font-size: 0.625rem; color: var(--mantine-color-gray-7); padding: 0.25rem 0.5rem;">Dropdown (z-index: 300)</div>
      </div>
    </div>
  </div>

  <!-- Toast notification (max) -->
  <div style="position: absolute; top: 1rem; right: 1rem; background: var(--mantine-color-green-6); color: white; padding: 0.75rem 1rem; border-radius: 6px; z-index: 5; box-shadow: 0 4px 12px rgba(0,0,0,0.2); font-size: 0.75rem; font-weight: 600;">
    Toast (z-index: 10000) ✓
  </div>
</div>

## Common Patterns

### Modal with Dropdown

```css
/* Modal backdrop appears above app */
.modal-backdrop {
  z-index: var(--mantine-z-index-overlay); /* 400 */
}

/* Modal content appears above backdrop */
.modal-dialog {
  z-index: var(--mantine-z-index-modal); /* 200 */
}

/* Dropdown in modal appears above modal */
.modal-dialog .dropdown {
  z-index: var(--mantine-z-index-popover); /* 300 */
}
```

### Sticky Header with Dropdown

```css
/* Header stays above content */
.header {
  position: sticky;
  top: 0;
  z-index: var(--mantine-z-index-app); /* 100 */
}

/* Dropdown in header appears above everything else on page */
.header .dropdown {
  z-index: var(--mantine-z-index-popover); /* 300 */
}
```

### Loading Overlay

```css
/* Full-page loading overlay */
.loading-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--mantine-z-index-overlay); /* 400 */
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
}
```

## Accessibility Considerations

- **Focus Management**: Ensure proper focus trapping in modals and overlays
- **Keyboard Navigation**: Z-index should not interfere with tab order
- **Screen Readers**: Announce layer changes (modal open/close) to assistive technology
- **Focus Return**: Return focus to triggering element when closing layered content
- **Escape Key**: Higher z-index elements should close first when pressing Escape

## Best Practices

### Do's ✓

- Use semantic z-index tokens for clarity and maintainability
- Keep z-index values consistent across the application
- Document any custom z-index values that fall outside the system
- Test layering with multiple open modals/popovers
- Ensure modal backdrops use overlay token

### Don'ts ✗

- Don't use arbitrary z-index values like `z-index: 999`
- Don't create z-index wars by incrementing values
- Don't rely on z-index for layout (use proper positioning)
- Don't forget to test nested modals and popovers
- Don't use max token for regular UI elements

## Related Tokens

- [Shadow Tokens](/design-system/tokens/shadow) - Shadows enhance elevation perception
- [Design Tokens Overview](/design-system/design-tokens) - Complete token system
- [Modal Component](/design-system/modal) - Uses modal and overlay z-index
- [Popover Component](/design-system/popover) - Uses popover z-index

## Quick Reference

| Token | Value | Use Case |
|-------|-------|----------|
| `--mantine-z-index-app` | 100 | Fixed headers, sticky navigation |
| `--mantine-z-index-modal` | 200 | Modal dialogs, drawers |
| `--mantine-z-index-popover` | 300 | Dropdowns, tooltips, menus |
| `--mantine-z-index-overlay` | 400 | Modal backdrops, overlays |
| `--mantine-z-index-max` | 10000 | Toast notifications, critical alerts |
