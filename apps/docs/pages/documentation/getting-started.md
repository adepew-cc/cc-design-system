---
layout: layouts/base.njk
title: Getting Started
description: Learn how to integrate the ClearCompany Design System into your project.
permalink: /documentation/getting-started/
---

# Getting Started

Welcome to the ClearCompany Design System! This guide will help you get up and running quickly.

## Installation

Install the ClearCo UI package:

```bash
npm install @clearcompany/clearco-ui
```

Or with pnpm:

```bash
pnpm add @clearcompany/clearco-ui
```

## Basic Setup

Import the theme provider and styles in your application:

```jsx
import { ThemeProvider } from '@clearcompany/clearco-ui';
import '@clearcompany/clearco-ui/lib/main.css';

function App() {
  return (
    <ThemeProvider>
      <YourApp />
    </ThemeProvider>
  );
}

export default App;
```

## Custom Fonts & Typography

The ClearCompany Design System uses **custom web fonts** for enhanced accessibility and brand consistency, unlike Mantine's default system fonts:

- **Atkinson Hyperlegible Next** - For headings and titles (designed specifically for improved readability)
- **Public Sans** - For body text and labels (professional typeface from the U.S. Web Design System)
- **System monospace fonts** - For code blocks

### Automatic Font Loading

When you use the documentation site or ClearCo UI theme, fonts are automatically loaded from Google Fonts CDN. The base layout includes:

```html
<!-- Google Fonts are preloaded for optimal performance -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;700&family=Public+Sans:wght@400;600;700&display=swap" rel="stylesheet">
```

### Using Typography Tokens

Access typography via CSS variables following Mantine's naming conventions:

```css
/* Headings */
h1, h2, h3 {
  font-family: var(--mantine-font-family-headings);
  /* "Atkinson Hyperlegible Next" with system font fallbacks */
}

/* Body text */
body, p, span {
  font-family: var(--mantine-font-family);
  /* "Public Sans" with system font fallbacks */
}

/* Code blocks */
code, pre {
  font-family: var(--mantine-font-family-monospace);
  /* System monospace fonts */
}

/* Font sizes */
.text-sm {
  font-size: var(--mantine-font-size-sm); /* 14px */
}

/* Font weights */
.text-semibold {
  font-weight: var(--mantine-font-weight-semibold); /* 600 */
}

/* Line heights */
.text-tight {
  line-height: var(--mantine-line-height-tight); /* 1.25 */
}
```

### Available Font Weights

Both custom fonts include three weights:
- **400** (Regular) - For body text
- **600** (Semibold) - For subheadings and emphasis
- **700** (Bold) - For headings and strong emphasis

Learn more in the [Typography Guidelines](/brand-guidelines/typography) and [Typography Tokens](/design-system/tokens/typography) documentation.

## Using Components

Once set up, you can import and use components:

```jsx
import { Button, TextInput, Modal } from '@clearcompany/clearco-ui';

function MyComponent() {
  return (
    <div>
      <TextInput label="Email" placeholder="Enter your email" />
      <Button variant="primary">Submit</Button>
    </div>
  );
}
```

## Next Steps

- [Browse Components](/design-system/components)
- [Review Guidelines](/brand-guidelines)
- [Access Design Tokens](/design-system/design-tokens)
- [Join the Community](/support)

## Getting Help

If you need assistance:
- Check the [Documentation](/documentation)
- Visit [Support](/support)
- Contact the design system team
