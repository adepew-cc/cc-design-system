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
