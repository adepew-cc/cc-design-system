---
layout: layouts/base.njk
title: Typography Tokens
description: Explore all 21 typography tokens including font families, sizes, weights, and line heights with live examples.
permalink: /design-system/tokens/typography/
---

# Typography Tokens

Our typography system includes **21 tokens** for font families, sizes, weights, and line heights. All tokens follow DTCG v1.0 standards and provide a consistent typographic scale.

<div style="margin: 2rem 0; padding: 1.5rem; background: var(--mantine-color-blue-0); border-left: 4px solid var(--mantine-color-blue-6); border-radius: 6px;">
  <div style="display: flex; align-items: start; gap: 1rem;">
    <div style="font-size: 1.5rem; flex-shrink: 0;">ℹ️</div>
    <div>
      <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Custom Fonts vs Mantine Defaults</div>
      <div style="font-size: 0.875rem; color: var(--mantine-color-gray-8); line-height: 1.5;">
        Unlike Mantine's default system fonts, ClearCompany uses <strong>custom web fonts</strong> for brand consistency and enhanced accessibility:
        <ul style="margin: 0.5rem 0 0 1.25rem; padding: 0;">
          <li><strong>Atkinson Hyperlegible Next</strong> for headings - designed specifically for improved readability and accessibility</li>
          <li><strong>Public Sans</strong> for body text - a professional, neutral typeface from the U.S. Web Design System</li>
        </ul>
        Both fonts include system font fallbacks for reliable rendering on all devices.
      </div>
    </div>
  </div>
</div>

## Font Families

We use custom web fonts with comprehensive fallbacks for optimal readability and brand consistency.

<div style="display: grid; gap: 1.5rem; margin: 2rem 0;">
  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="margin-bottom: 1rem;">
      <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Body Text</div>
      <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7); margin-bottom: 0.75rem;">--mantine-typography-fontFamily-body</div>
      <div style="font-family: var(--mantine-typography-fontFamily-body); padding: 1rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
        <div style="font-size: 1.125rem; line-height: 1.6; color: var(--mantine-color-gray-8); margin-bottom: 1rem;">
          The quick brown fox jumps over the lazy dog. This is the primary font stack used for all body text, paragraphs, and general content throughout the design system.
        </div>
        <div style="font-size: 1.25rem; line-height: 1.5; color: var(--mantine-color-gray-9); padding: 0.75rem 0; border-top: 1px solid var(--mantine-color-gray-2);">
          <div style="margin-bottom: 0.5rem;">ABCDEFGHIJKLMNOPQRSTUVWXYZ</div>
          <div style="margin-bottom: 0.5rem;">abcdefghijklmnopqrstuvwxyz</div>
          <div style="margin-bottom: 0.5rem;">0123456789</div>
          <div>!@#$%^&*()_+-=[]{}|;':",./<>?</div>
        </div>
      </div>
      <div style="margin-top: 0.75rem; font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
        "Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="margin-bottom: 1rem;">
      <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Headings</div>
      <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7); margin-bottom: 0.75rem;">--mantine-typography-fontFamily-heading</div>
      <div style="font-family: var(--mantine-typography-fontFamily-heading); padding: 1rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
        <div style="font-size: 1.5rem; font-weight: 700; line-height: 1.25; color: var(--mantine-color-gray-9); margin-bottom: 1rem;">
          The Quick Brown Fox Jumps Over the Lazy Dog
        </div>
        <div style="font-size: 1.25rem; font-weight: 600; line-height: 1.5; color: var(--mantine-color-gray-9); padding: 0.75rem 0; border-top: 1px solid var(--mantine-color-gray-2);">
          <div style="margin-bottom: 0.5rem;">ABCDEFGHIJKLMNOPQRSTUVWXYZ</div>
          <div style="margin-bottom: 0.5rem;">abcdefghijklmnopqrstuvwxyz</div>
          <div style="margin-bottom: 0.5rem;">0123456789</div>
          <div>!@#$%^&*()_+-=[]{}|;':",./<>?</div>
        </div>
      </div>
      <div style="margin-top: 0.75rem; font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
        "Atkinson Hyperlegible Next", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif
      </div>
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="margin-bottom: 1rem;">
      <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Monospace</div>
      <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7); margin-bottom: 0.75rem;">--mantine-typography-fontFamily-monospace</div>
      <div style="font-family: var(--mantine-typography-fontFamily-monospace); padding: 1rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
        <div style="font-size: 0.875rem; line-height: 1.6; color: var(--mantine-color-gray-8); margin-bottom: 1rem;">
          const token = '--mantine-color-primary';<br>
          function applyToken(value) {<br>
          &nbsp;&nbsp;return `var(${value})`;<br>
          }
        </div>
        <div style="font-size: 1rem; line-height: 1.5; color: var(--mantine-color-gray-9); padding: 0.75rem 0; border-top: 1px solid var(--mantine-color-gray-2);">
          <div style="margin-bottom: 0.5rem;">ABCDEFGHIJKLMNOPQRSTUVWXYZ</div>
          <div style="margin-bottom: 0.5rem;">abcdefghijklmnopqrstuvwxyz</div>
          <div style="margin-bottom: 0.5rem;">0123456789</div>
          <div>!@#$%^&*()_+-=[]{}|;':",./<>?</div>
        </div>
      </div>
      <div style="margin-top: 0.75rem; font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
        ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace
      </div>
    </div>
  </div>
</div>

## Font Sizes

Our typographic scale follows a modular approach with 8 sizes from 12px to 36px.

<div style="margin: 2rem 0;">
  <div style="display: flex; flex-direction: column; gap: 1rem;">
    <div style="display: flex; align-items: baseline; gap: 1.5rem; padding: 1rem; border-radius: 6px; border: 1px solid var(--mantine-color-gray-3); background: white;">
      <div style="min-width: 140px;">
        <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-9); font-weight: 600;">xs</div>
        <div style="font-family: monospace; font-size: 0.6875rem; color: var(--mantine-color-gray-6);">12px / 0.75rem</div>
      </div>
      <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-7); min-width: 200px;">--mantine-typography-fontSize-xs</div>
      <div style="flex: 1; font-size: var(--mantine-typography-fontSize-xs); color: var(--mantine-color-gray-9);">The quick brown fox jumps over the lazy dog</div>
    </div>

    <div style="display: flex; align-items: baseline; gap: 1.5rem; padding: 1rem; border-radius: 6px; border: 1px solid var(--mantine-color-gray-3); background: white;">
      <div style="min-width: 140px;">
        <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-9); font-weight: 600;">sm</div>
        <div style="font-family: monospace; font-size: 0.6875rem; color: var(--mantine-color-gray-6);">14px / 0.875rem</div>
      </div>
      <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-7); min-width: 200px;">--mantine-typography-fontSize-sm</div>
      <div style="flex: 1; font-size: var(--mantine-typography-fontSize-sm); color: var(--mantine-color-gray-9);">The quick brown fox jumps over the lazy dog</div>
    </div>

    <div style="display: flex; align-items: baseline; gap: 1.5rem; padding: 1rem; border-radius: 6px; border: 1px solid var(--mantine-color-gray-3); background: white;">
      <div style="min-width: 140px;">
        <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-9); font-weight: 600;">md</div>
        <div style="font-family: monospace; font-size: 0.6875rem; color: var(--mantine-color-gray-6);">16px / 1rem</div>
      </div>
      <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-7); min-width: 200px;">--mantine-typography-fontSize-md</div>
      <div style="flex: 1; font-size: var(--mantine-typography-fontSize-md); color: var(--mantine-color-gray-9);">The quick brown fox jumps over the lazy dog</div>
    </div>

    <div style="display: flex; align-items: baseline; gap: 1.5rem; padding: 1rem; border-radius: 6px; border: 1px solid var(--mantine-color-gray-3); background: white;">
      <div style="min-width: 140px;">
        <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-9); font-weight: 600;">lg</div>
        <div style="font-family: monospace; font-size: 0.6875rem; color: var(--mantine-color-gray-6);">18px / 1.125rem</div>
      </div>
      <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-7); min-width: 200px;">--mantine-typography-fontSize-lg</div>
      <div style="flex: 1; font-size: var(--mantine-typography-fontSize-lg); color: var(--mantine-color-gray-9);">The quick brown fox jumps over the lazy dog</div>
    </div>

    <div style="display: flex; align-items: baseline; gap: 1.5rem; padding: 1rem; border-radius: 6px; border: 1px solid var(--mantine-color-gray-3); background: white;">
      <div style="min-width: 140px;">
        <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-9); font-weight: 600;">xl</div>
        <div style="font-family: monospace; font-size: 0.6875rem; color: var(--mantine-color-gray-6);">20px / 1.25rem</div>
      </div>
      <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-7); min-width: 200px;">--mantine-typography-fontSize-xl</div>
      <div style="flex: 1; font-size: var(--mantine-typography-fontSize-xl); color: var(--mantine-color-gray-9);">The quick brown fox jumps over the lazy dog</div>
    </div>

    <div style="display: flex; align-items: baseline; gap: 1.5rem; padding: 1rem; border-radius: 6px; border: 1px solid var(--mantine-color-gray-3); background: white;">
      <div style="min-width: 140px;">
        <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-9); font-weight: 600;">2xl</div>
        <div style="font-family: monospace; font-size: 0.6875rem; color: var(--mantine-color-gray-6);">24px / 1.5rem</div>
      </div>
      <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-7); min-width: 200px;">--mantine-typography-fontSize-2xl</div>
      <div style="flex: 1; font-size: var(--mantine-typography-fontSize-2xl); color: var(--mantine-color-gray-9);">The quick brown fox jumps over the lazy dog</div>
    </div>

    <div style="display: flex; align-items: baseline; gap: 1.5rem; padding: 1rem; border-radius: 6px; border: 1px solid var(--mantine-color-gray-3); background: white;">
      <div style="min-width: 140px;">
        <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-9); font-weight: 600;">3xl</div>
        <div style="font-family: monospace; font-size: 0.6875rem; color: var(--mantine-color-gray-6);">30px / 1.875rem</div>
      </div>
      <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-7); min-width: 200px;">--mantine-typography-fontSize-3xl</div>
      <div style="flex: 1; font-size: var(--mantine-typography-fontSize-3xl); color: var(--mantine-color-gray-9);">The quick brown fox jumps</div>
    </div>

    <div style="display: flex; align-items: baseline; gap: 1.5rem; padding: 1rem; border-radius: 6px; border: 1px solid var(--mantine-color-gray-3); background: white;">
      <div style="min-width: 140px;">
        <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-9); font-weight: 600;">4xl</div>
        <div style="font-family: monospace; font-size: 0.6875rem; color: var(--mantine-color-gray-6);">36px / 2.25rem</div>
      </div>
      <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-7); min-width: 200px;">--mantine-typography-fontSize-4xl</div>
      <div style="flex: 1; font-size: var(--mantine-typography-fontSize-4xl); color: var(--mantine-color-gray-9);">The quick brown fox</div>
    </div>
  </div>
</div>

### Recommended Usage

- **xs (12px)**: Captions, labels, timestamps
- **sm (14px)**: Secondary text, helper text, small UI elements
- **md (16px)**: Body text, paragraphs, default size (base)
- **lg (18px)**: Lead paragraphs, emphasized body text
- **xl (20px)**: Subheadings, section titles
- **2xl (24px)**: H3 headings
- **3xl (30px)**: H2 headings
- **4xl (36px)**: H1 headings, hero text

## Font Weights

Four weight options provide hierarchy and emphasis.

<div style="margin: 2rem 0; display: grid; gap: 1.5rem;">
  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Normal</div>
    <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7); margin-bottom: 1rem;">--mantine-typography-fontWeight-normal</div>
    <div style="font-size: 1.5rem; font-weight: var(--mantine-typography-fontWeight-normal); color: var(--mantine-color-gray-9); padding: 1rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
      400 - Body text, paragraphs
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Medium</div>
    <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7); margin-bottom: 1rem;">--mantine-typography-fontWeight-medium</div>
    <div style="font-size: 1.5rem; font-weight: var(--mantine-typography-fontWeight-medium); color: var(--mantine-color-gray-9); padding: 1rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
      500 - Emphasized text, labels
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Semibold</div>
    <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7); margin-bottom: 1rem;">--mantine-typography-fontWeight-semibold</div>
    <div style="font-size: 1.5rem; font-weight: var(--mantine-typography-fontWeight-semibold); color: var(--mantine-color-gray-9); padding: 1rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
      600 - Subheadings, buttons
    </div>
  </div>

  <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Bold</div>
    <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7); margin-bottom: 1rem;">--mantine-typography-fontWeight-bold</div>
    <div style="font-size: 1.5rem; font-weight: var(--mantine-typography-fontWeight-bold); color: var(--mantine-color-gray-9); padding: 1rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
      700 - Headings, emphasis
    </div>
  </div>
</div>

## Line Heights

Three line height options for different content types.

<div style="margin: 2rem 0;">
  <div style="display: grid; gap: 1.5rem;">
    <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
        <div>
          <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Tight</div>
          <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-typography-lineHeight-tight</div>
        </div>
        <div style="font-family: monospace; font-size: 1.5rem; font-weight: 600; color: var(--mantine-color-primary);">1.25</div>
      </div>
      <div style="font-size: 1.5rem; font-weight: 600; line-height: var(--mantine-typography-lineHeight-tight); color: var(--mantine-color-gray-9); padding: 1rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
        Design System<br>Typography Scale<br>Heading Example
      </div>
      <div style="margin-top: 0.75rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">Best for headings and compact text</div>
    </div>

    <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
        <div>
          <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Normal</div>
          <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-typography-lineHeight-normal</div>
        </div>
        <div style="font-family: monospace; font-size: 1.5rem; font-weight: 600; color: var(--mantine-color-primary);">1.5</div>
      </div>
      <div style="font-size: 1rem; line-height: var(--mantine-typography-lineHeight-normal); color: var(--mantine-color-gray-9); padding: 1rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
        This is body text using the normal line height. It provides comfortable reading for paragraphs and general content. The spacing between lines is balanced for readability without being too loose or too tight.
      </div>
      <div style="margin-top: 0.75rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">Best for body text and paragraphs</div>
    </div>

    <div style="padding: 1.5rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
        <div>
          <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--mantine-color-gray-9); font-size: 1rem;">Relaxed</div>
          <div style="font-family: monospace; font-size: 0.875rem; color: var(--mantine-color-gray-7);">--mantine-typography-lineHeight-relaxed</div>
        </div>
        <div style="font-family: monospace; font-size: 1.5rem; font-weight: 600; color: var(--mantine-color-primary);">1.75</div>
      </div>
      <div style="font-size: 1.125rem; line-height: var(--mantine-typography-lineHeight-relaxed); color: var(--mantine-color-gray-9); padding: 1rem; background: var(--mantine-color-gray-0); border-radius: 6px;">
        This is lead text using the relaxed line height. It creates more breathing room between lines, making it ideal for larger text that needs enhanced readability and a more open, airy feel.
      </div>
      <div style="margin-top: 0.75rem; font-size: 0.875rem; color: var(--mantine-color-gray-6);">Best for large text and lead paragraphs</div>
    </div>
  </div>
</div>

## Typography Combinations

Common patterns combining size, weight, and line height.

<div style="margin: 2rem 0; display: grid; gap: 1.5rem;">
  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-size: var(--mantine-typography-fontSize-4xl); font-weight: var(--mantine-typography-fontWeight-bold); line-height: var(--mantine-typography-lineHeight-tight); color: var(--mantine-color-gray-9); margin-bottom: 0.5rem;">
      H1 Heading
    </div>
    <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      fontSize-4xl (36px) · fontWeight-bold (700) · lineHeight-tight (1.25)
    </div>
  </div>

  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-size: var(--mantine-typography-fontSize-3xl); font-weight: var(--mantine-typography-fontWeight-bold); line-height: var(--mantine-typography-lineHeight-tight); color: var(--mantine-color-gray-9); margin-bottom: 0.5rem;">
      H2 Heading
    </div>
    <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      fontSize-3xl (30px) · fontWeight-bold (700) · lineHeight-tight (1.25)
    </div>
  </div>

  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-size: var(--mantine-typography-fontSize-2xl); font-weight: var(--mantine-typography-fontWeight-semibold); line-height: var(--mantine-typography-lineHeight-tight); color: var(--mantine-color-gray-9); margin-bottom: 0.5rem;">
      H3 Heading
    </div>
    <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      fontSize-2xl (24px) · fontWeight-semibold (600) · lineHeight-tight (1.25)
    </div>
  </div>

  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-size: var(--mantine-typography-fontSize-xl); font-weight: var(--mantine-typography-fontWeight-semibold); line-height: var(--mantine-typography-lineHeight-tight); color: var(--mantine-color-gray-9); margin-bottom: 0.5rem;">
      H4 Heading
    </div>
    <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      fontSize-xl (20px) · fontWeight-semibold (600) · lineHeight-tight (1.25)
    </div>
  </div>

  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-size: var(--mantine-typography-fontSize-lg); font-weight: var(--mantine-typography-fontWeight-semibold); line-height: var(--mantine-typography-lineHeight-tight); color: var(--mantine-color-gray-9); margin-bottom: 0.5rem;">
      H5 Heading
    </div>
    <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      fontSize-lg (18px) · fontWeight-semibold (600) · lineHeight-tight (1.25)
    </div>
  </div>

  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-size: var(--mantine-typography-fontSize-md); font-weight: var(--mantine-typography-fontWeight-semibold); line-height: var(--mantine-typography-lineHeight-tight); color: var(--mantine-color-gray-9); margin-bottom: 0.5rem;">
      H6 Heading
    </div>
    <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      fontSize-md (16px) · fontWeight-semibold (600) · lineHeight-tight (1.25)
    </div>
  </div>

  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-size: var(--mantine-typography-fontSize-lg); font-weight: var(--mantine-typography-fontWeight-normal); line-height: var(--mantine-typography-lineHeight-relaxed); color: var(--mantine-color-gray-8); margin-bottom: 0.5rem;">
      This is a lead paragraph with larger text and relaxed line height. It's designed to introduce content and draw attention to important opening statements.
    </div>
    <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      fontSize-lg (18px) · fontWeight-normal (400) · lineHeight-relaxed (1.75)
    </div>
  </div>

  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-size: var(--mantine-typography-fontSize-md); font-weight: var(--mantine-typography-fontWeight-normal); line-height: var(--mantine-typography-lineHeight-normal); color: var(--mantine-color-gray-8); margin-bottom: 0.5rem;">
      This is regular body text using the default medium size with normal line height. It's the most common text style for paragraphs and general content throughout the interface.
    </div>
    <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      fontSize-md (16px) · fontWeight-normal (400) · lineHeight-normal (1.5)
    </div>
  </div>

  <div style="padding: 2rem; border-radius: 8px; border: 1px solid var(--mantine-color-gray-3); background: white;">
    <div style="font-size: var(--mantine-typography-fontSize-sm); font-weight: var(--mantine-typography-fontWeight-medium); line-height: var(--mantine-typography-lineHeight-normal); color: var(--mantine-color-gray-7); margin-bottom: 0.5rem;">
      This is small UI text with medium weight, perfect for labels, captions, and secondary information.
    </div>
    <div style="font-family: monospace; font-size: 0.75rem; color: var(--mantine-color-gray-6);">
      fontSize-sm (14px) · fontWeight-medium (500) · lineHeight-normal (1.5)
    </div>
  </div>
</div>

## Usage Examples

### CSS

```css
.heading-1 {
  font-family: var(--mantine-typography-fontFamily-heading);
  font-size: var(--mantine-typography-fontSize-4xl);
  font-weight: var(--mantine-typography-fontWeight-bold);
  line-height: var(--mantine-typography-lineHeight-tight);
}

.body-text {
  font-family: var(--mantine-typography-fontFamily-body);
  font-size: var(--mantine-typography-fontSize-md);
  font-weight: var(--mantine-typography-fontWeight-normal);
  line-height: var(--mantine-typography-lineHeight-normal);
}

.code-block {
  font-family: var(--mantine-typography-fontFamily-monospace);
  font-size: var(--mantine-typography-fontSize-sm);
}
```

### Component Example

```css
.button-text {
  font-size: var(--mantine-typography-fontSize-sm);
  font-weight: var(--mantine-typography-fontWeight-semibold);
  line-height: 1;
}

.label {
  font-size: var(--mantine-typography-fontSize-xs);
  font-weight: var(--mantine-typography-fontWeight-medium);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
```

## Accessibility

Our typography tokens are designed with accessibility in mind:

- **Minimum size**: Body text is 16px (1rem) for comfortable reading
- **Line height**: 1.5 for body text meets WCAG guidelines for readability
- **Contrast**: Use with semantic color tokens to ensure proper contrast ratios
- **Responsive**: All sizes use rem units for proper scaling with user font preferences

## Related Pages

- [Design Tokens Overview](/design-system/design-tokens) - Introduction to our token system
- [Color Tokens](/design-system/tokens/colors) - Visual color reference
- [Spacing Tokens](/design-system/tokens/spacing) - Margin and padding tokens
- [Token Impact Dashboard](/design-system/tokens/impact) - Analyze token usage
