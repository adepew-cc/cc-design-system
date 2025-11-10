---
title: Getting Started
summary: Learn how to integrate the ClearCompany Design System into your project.
category: documentation
navOrder: 1
navTitle: Getting Started
---

# Getting Started

Welcome to the ClearCompany Design System! This guide will help you get up and running quickly.

## Access & Installation

The ClearCompany component library is distributed privately for **internal product teams** and **approved partners** only.  

- **Internal teams**: follow the installation steps in the Engineering Handbook or request credentials in `#design-system`.  
- **Partners, acquisitions, and vendors**: contact your ClearCompany partnership lead to receive the integration bundle, which includes compiled assets, design tokens, and implementation guidance.

> The package is not available on the public npm registry. Commands such as `npm install @clearcompany/clearco-ui` or `pnpm add @clearcompany/clearco-ui` will not succeed outside our managed environment.

## Basic Setup

Once you have credentials, add the theme provider and global styles to your application entry point:

```tsx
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

After setup you can import components just as you would with any internal library:

```tsx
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
