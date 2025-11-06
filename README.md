# ClearCompany Design System

A comprehensive design system documentation portal built with Nest.js, React, Vite, and TypeScript. This project provides a marketing-friendly hub for the ClearCompany design system, similar to Workday Canvas.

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
pnpm install

# 2. Build shared packages
pnpm --filter @cc/design-content-model build

# 3. Start the backend (in one terminal)
pnpm --filter server start:dev

# 4. Start the frontend (in another terminal)
pnpm --filter site dev
```

The site will be available at **http://localhost:5173**

The backend API runs on **http://localhost:3001**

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
This starts the Vite dev server on port 5173 with HMR (Hot Module Replacement).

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
4. **Visit** http://localhost:5173

### Troubleshooting

- **Port already in use:** Make sure ports 3001 and 5173 are not being used by other applications
- **TypeScript errors:** Run `pnpm --filter @cc/design-content-model build` to rebuild the shared package
- **Module not found errors:** Try `pnpm install` again to ensure all dependencies are installed

### Building for Production

```bash
# Build all packages and applications
pnpm build
```

## Features

- **Content Management**: MDX-based content with frontmatter support
- **Component Documentation**: Integration-ready for Storybook embeds
- **Design Resources**: Figma file references and download links
- **Accessibility Guidelines**: Public-facing documentation
- **Responsive Layout**: Mobile-friendly design inspired by Workday Canvas
- **Type-Safe**: Full TypeScript coverage across frontend and backend

## Technology Stack

- **Backend**: Nest.js, TypeScript, gray-matter
- **Frontend**: React 19, Vite, React Router, TanStack Query
- **UI Framework**: Mantine 8.1.1 (Direct usage)
- **Styling**: Mantine core styles
- **Content**: MDX with remark-gfm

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

## UI Framework

This project currently uses **Mantine** directly for UI components. ClearCo UI is available in the workspace for future integration.

**Components Used:**
- Mantine 8.1.1 components (Button, Badge, AppShell, NavLink, etc.)
- Mantine layout system (Container, Stack, Grid, Group, etc.)
- Mantine theme system

### Future: ClearCo UI Integration

The project includes `@clearcompany/clearco-ui` as a dependency for future use:

**To integrate ClearCo UI:**
1. Build clearco-ui: `cd ../clearco-ui && npm run build:all`
2. Import components from `@clearcompany/clearco-ui/core`
3. Wrap app with `<ThemeProvider themeName="clearco21-light">`
4. See clearco-ui documentation at `../clearco-ui/src/gettingStarted.mdx`

**For production:**
Replace the local file reference with the npm registry version:
```json
"@clearcompany/clearco-ui": "^0.5.5"
```

Configure npm authentication in `.npmrc`:
```
@clearcompany:registry=https://ccpm.clearco.tools/npm/npm-private/
//ccpm.clearco.tools/npm/npm-private/:_authToken=${NPM_TOKEN}
always-auth=true
```

## Future Enhancements

- [ ] Authentication for partner/acquisition access
- [ ] Storybook iframe embeds
- [ ] Figma embed integration
- [ ] Component search functionality
- [ ] Dark mode support
- [ ] Multi-language support via i18next

## License

ISC

