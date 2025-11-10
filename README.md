# ClearCompany Design System

A comprehensive design system documentation portal built with Nest.js, React, Vite, and TypeScript. This project provides a marketing-friendly hub for the ClearCompany design system with an interactive component library showcase, featuring a persistent left sidebar navigation and full integration with ClearCo UI.

## Project Structure

```
cc-design-system/
├── apps/
│   ├── server/          # Nest.js backend for content delivery
│   └── site/            # Vite + React frontend
├── packages/
│   └── content-model/   # Shared TypeScript types
└── content/             # MDX content files
```

## Getting Started

### Prerequisites

- Node.js 22.x
- pnpm 9.x or higher

### Quick Start

```bash
# 1. Install dependencies
pnpm dev:install

# 2. Build shared packages
pnpm dev:build

# 3. Start all services (CMS, Backend, Frontend)
pnpm dev:start
```

The site will be available at **http://localhost:5173**  
The backend API runs on **http://localhost:3001**  
The CMS admin interface is at **http://localhost:5173/admin**

**Note:** The dev server port may vary. Check the terminal output for the actual port.

### Development Scripts

The project includes convenient scripts for managing the development environment:

```bash
# Install all dependencies
pnpm dev:install

# Build all packages and apps
pnpm dev:build

# Start all services (CMS proxy, Backend, Frontend)
pnpm dev:start

# Stop all services
pnpm dev:down
```

**Individual service commands:**
```bash
# Start CMS proxy server only
pnpm cms

# Start backend only
pnpm --filter server start:dev

# Start frontend only
pnpm --filter site dev
```

### Development

#### Option 1: Run in separate terminals (recommended for debugging)

**Terminal 1 - Backend:**
```bash
pnpm --filter server start:dev
```
This starts the Nest.js backend on port 3001 with hot-reload enabled.

**Terminal 2 - Frontend:**
```bash
pnpm --filter site dev
```
This starts the Vite dev server with HMR (Hot Module Replacement).

#### Option 2: Quick development script

```bash
pnpm dev
```
This runs the frontend only (backend must be started separately).

### First Time Setup

If this is your first time running the project:

1. **Install dependencies:** `pnpm install`
2. **Build shared packages:** `pnpm --filter @cc/design-content-model build`
3. **Start both servers** as described above
4. **Visit** the URL shown in the terminal (typically http://localhost:5175)

### Content Management System (CMS)

The design system includes **Decap CMS** - a visual editor for non-technical users to edit markdown content files.

**To use the CMS:**

The easiest way is to use the development scripts:

```bash
# Start all services (includes CMS proxy server)
pnpm dev:start
```

Then open the CMS in your browser:
```
http://localhost:5173/admin
```

**What you can edit:**
- Brand Guidelines (logo, colors, typography, etc.)
- Design System documentation
- Getting Started guides
- Resources pages

The CMS provides a user-friendly interface with:
- Rich text markdown editor
- Live preview
- Media uploads
- Git-based workflow (changes are saved as commits)

**Note:** The CMS config file (`config.yml`) must exist in both:
- `apps/site/public/admin/config.yml` (for static serving)
- `config.yml` (workspace root, for decap-server)

When updating the config, update both files to keep them in sync.

### Troubleshooting

- **Port already in use:** Make sure port 3001 (backend) is not being used. Frontend will automatically find an available port
- **TypeScript errors:** Run `pnpm --filter @cc/design-content-model build` to rebuild the shared package
- **Module not found errors:** Try `pnpm install` again to ensure all dependencies are installed
- **CORS errors:** Ensure both frontend and backend servers are running. The backend CORS is configured for ports 5173 and 5175

### Building for Production

```bash
# Build all packages and applications
pnpm build
```

## Features

- **Interactive Component Library**: Comprehensive showcase of all ClearCo UI components with live examples
- **Sticky Left Sidebar Navigation**: Persistent, collapsible navigation menu that stays visible while scrolling
- **Content Management**: MDX-based content with frontmatter support
- **Component Documentation**: Integration-ready for Storybook embeds
- **Design Resources**: Figma file references and download links
- **Accessibility Guidelines**: Public-facing documentation
- **Responsive Layout**: Full-width header and flexible sidebar layout
- **Type-Safe**: Full TypeScript coverage across frontend and backend
- **ClearCo UI Integration**: Complete integration with the ClearCompany component library

## Technology Stack

- **Backend**: Nest.js, TypeScript, gray-matter
- **Frontend**: React 18, Vite, React Router v7, TanStack Query
- **UI Framework**: ClearCo UI 0.5.4 (built on Mantine 8.1.1)
- **Styling**: ClearCo UI theme system with ClearCompany design tokens
- **Content**: MDX with remark-gfm

## Layout Architecture

The site uses a custom flexbox layout with:

- **Full-width header**: Spans the entire viewport with ClearCompany branding
- **Sticky left sidebar**: 260px wide navigation that remains visible while scrolling
  - Collapsible sections for organized navigation
  - Active state indicators
  - Smooth scroll to section anchors on the Components page
- **Main content area**: Flexible width with light gray background
- **Sticky positioning**: Sidebar sticks 64px from top (below header) with independent scroll

## Adding Content

Create MDX files in the `content/` directory:

```mdx
---
title: Your Page Title
summary: Brief description
category: components
hero:
  title: Hero Title
  description: Hero description
---

## Your Content

Write your content here using Markdown.
```

## ClearCo UI Integration

This project uses **ClearCo UI** (v0.5.4) as the primary component library, which is built on Mantine 8.1.1.

**Components Showcased:**
- Button (Primary, Secondary, Tertiary variants)
- Badge, Avatar, Loader, ActionIcon
- AlertBanner, Modal, Drawer, Notifications
- Tabs, NavLink, Stepper, Menu
- TextInput, NumberInput, Checkbox, Switch, Select, Multiselect
- Progress, Indicator, Dropzone
- Grid layout system

**Integration Details:**
```tsx
import { ThemeProvider, Button, NavLink, /* ... */ } from '@clearcompany/clearco-ui';
import '@clearcompany/clearco-ui/lib/main.css';

// Wrap app with ThemeProvider
<ThemeProvider>
  <App />
</ThemeProvider>
```

**For production:**
Install from the npm registry:
```json
"@clearcompany/clearco-ui": "^0.5.4"
```

Configure npm authentication in `.npmrc`:
```
@clearcompany:registry=https://ccpm.clearco.tools/npm/npm-private/
//ccpm.clearco.tools/npm/npm-private/:_authToken=${NPM_TOKEN}
always-auth=true
```

## Pages

- **Overview** (`/`): Homepage with design system introduction
- **Get Started** (`/get-started/introduction`): Onboarding and setup guides
- **Guidelines** (`/guidelines`): Design principles and best practices
- **Components** (`/components`): Interactive component library with live examples organized by category:
  - Buttons & Actions
  - Form Inputs
  - Selection Controls
  - Feedback & Status
  - Overlays & Dialogs
  - Navigation
  - Layout & Containers
  - Data Display
  - File Upload
- **Resources** (`/resources`): Links to Figma, Storybook, and other design resources

## Future Enhancements

- [ ] Authentication for partner/acquisition access
- [ ] Storybook iframe embeds
- [ ] Figma embed integration
- [ ] Component search functionality
- [ ] Dark mode support
- [ ] Multi-language support via i18next
- [ ] Mobile responsive navigation menu

## License

ISC

