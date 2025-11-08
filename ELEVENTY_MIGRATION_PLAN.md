# 11ty Migration Plan: ClearCompany Design System Portal

## Executive Summary

**Objective**: Migrate ClearCompany Design System from React SPA to hybrid 11ty + React architecture supporting 135-235 pages with authentication, blog, and CMS authoring.

**Timeline**: 12 weeks core implementation + ongoing content creation

**Team**: 1-2 developers + content team (technical writers)

**Outcome**: Production-ready design system portal with:
- Static site generation (11ty)
- Visual CMS for non-developers (Decap CMS)
- Authentication for gated content (**Supabase Auth** - 50,000 MAU free)
- Search functionality (Pagefind)
- Blog platform
- Interactive component playground (React)

**⚠️ IMPORTANT UPDATE**: This plan originally referenced Netlify Identity, which was deprecated on February 28, 2025. All authentication has been updated to use **Supabase Auth** instead.

---

## Current State vs. Target State

### Current State
```
apps/
  ├── server/     # NestJS backend
  └── site/       # React SPA
content/
  └── introduction.mdx  # 1 file
```

**Pages**: 3 (HomePage, ComponentsPage, ContentPage)
**Content workflow**: Developers edit MDX → git commit → API serves content

### Target State (from reference screenshot)

**Information Architecture:**
```
├── Home
├── Brand Guidelines
│   ├── Logo & Identity
│   ├── Typography
│   ├── Color Palette
│   ├── Iconography
│   ├── Voice & Tone
│   └── User Personas
├── Design System
│   ├── Design Tokens
│   ├── Components
│   ├── Patterns
│   └── Accessibility
├── Documentation
│   ├── Getting Started
│   ├── For Teams
│   ├── For Partners
│   └── Training
├── Resources
│   ├── For Designers
│   ├── For Developers
├── Media & Sales
│   ├── Press Kits
│   └── Sales Demos
├── Insights
│   ├── Blog
│   └── Authors
├── Careers
└── Support
```

**Estimated Pages**: 135-235 pages + growing blog
**Authentication**: Public + login-required sections
**Content Authors**: Technical writers (non-developers)

---

## Architecture Decision: Hybrid 11ty + React

### Why Hybrid?

| Content Type | Tool | Reason |
|-------------|------|--------|
| **Documentation** (100s of pages) | **11ty** | Static, SEO-friendly, fast builds |
| **Blog** | **11ty** | Built-in pagination, RSS, SEO |
| **Component Playground** | **React** | Interactive demos need state |
| **Gated Content** | **11ty + Supabase Auth** | Static pages with client-side auth |

### Full Stack

```
┌─────────────────────────────────────────────────┐
│  Presentation Layer                              │
├─────────────────────────────────────────────────┤
│  11ty Static Site (Primary)                     │
│  ├── Public pages (Brand Guidelines, Docs)      │
│  ├── Gated pages (Designer/Developer Resources) │
│  └── Blog (Insights section)                    │
│                                                  │
│  React Component Playground                     │
│  └── /components (interactive showcase)         │
└─────────────────────────────────────────────────┘
          ↓
┌─────────────────────────────────────────────────┐
│  Content Management Layer                       │
├─────────────────────────────────────────────────┤
│  Decap CMS (/admin)                             │
│  └── Visual editor for technical writers        │
└─────────────────────────────────────────────────┘
          ↓
┌─────────────────────────────────────────────────┐
│  Authentication Layer                            │
├─────────────────────────────────────────────────┤
│  Supabase Auth (50,000 MAU free)                │
│  └── JWT-based auth, Row Level Security (RLS)   │
│      role-based access (designer/developer/admin)│
└─────────────────────────────────────────────────┘
          ↓
┌─────────────────────────────────────────────────┐
│  Content Storage                                 │
├─────────────────────────────────────────────────┤
│  Git Repository (content/ directory)            │
│  └── Markdown files with frontmatter            │
└─────────────────────────────────────────────────┘
```

---

## Detailed Directory Structure

### Proposed Monorepo Structure

```
cc-design-system/
├── apps/
│   ├── docs/                    # NEW: 11ty site
│   │   ├── .eleventy.js        # 11ty config
│   │   ├── _includes/
│   │   │   ├── layouts/
│   │   │   │   ├── base.njk           # Base HTML
│   │   │   │   ├── home.njk           # Homepage
│   │   │   │   ├── content.njk        # Doc pages
│   │   │   │   ├── blog-list.njk      # Blog listing
│   │   │   │   ├── blog-post.njk      # Single post
│   │   │   │   └── placeholder.njk    # Coming soon
│   │   │   ├── components/
│   │   │   │   ├── header.njk
│   │   │   │   ├── footer.njk
│   │   │   │   ├── sidebar.njk
│   │   │   │   ├── breadcrumbs.njk
│   │   │   │   └── search.njk
│   │   │   └── shortcodes/
│   │   │       ├── button.njk
│   │   │       ├── callout.njk
│   │   │       └── image.njk
│   │   ├── _data/
│   │   │   ├── navigation.js          # Main nav structure
│   │   │   ├── site.js                # Global site data
│   │   │   └── authors.json           # Blog authors
│   │   ├── admin/
│   │   │   ├── index.html             # Decap CMS entry
│   │   │   └── config.yml             # CMS config
│   │   ├── public/
│   │   │   ├── css/
│   │   │   │   └── main.css
│   │   │   ├── js/
│   │   │   │   └── main.js
│   │   │   └── images/
│   │   ├── pages/                      # Custom pages
│   │   │   └── index.njk              # Homepage
│   │   └── _site/                      # Build output
│   │
│   ├── components/                  # RENAMED from "site"
│   │   └── (React component playground)
│   │
│   └── server/                      # DELETE after migration
│
├── packages/
│   ├── content-model/              # Keep, might update types
│   └── design-tokens/              # NEW: Shared CSS variables
│       ├── tokens.json
│       └── css/
│           ├── colors.css
│           ├── typography.css
│           └── spacing.css
│
├── content/                        # Reorganized structure
│   ├── brand-guidelines/
│   │   ├── logo-identity.md
│   │   ├── typography.md
│   │   ├── color-palette.md
│   │   ├── iconography.md
│   │   ├── voice-tone.md
│   │   └── user-personas.md
│   ├── design-system/
│   │   ├── design-tokens.md
│   │   ├── components/
│   │   │   ├── button.md
│   │   │   ├── input.md
│   │   │   └── (50+ component docs)
│   │   ├── patterns/
│   │   └── accessibility.md
│   ├── documentation/
│   │   ├── getting-started/
│   │   ├── for-teams/
│   │   ├── for-partners/
│   │   └── training/
│   ├── resources/
│   │   ├── designers/               # Login required
│   │   └── developers/              # Login required
│   ├── media-sales/
│   │   ├── press-kits/
│   │   └── sales-demos/
│   ├── blog/                        # Blog posts
│   │   ├── 2025-01-15-welcome.md
│   │   └── (50-100 posts over time)
│   ├── careers/
│   └── support/
│
├── netlify.toml                    # NEW: Netlify config
├── package.json
└── pnpm-workspace.yaml
```

---

## Phase 0: POC + Foundation (Weeks 1-3 + 2 days)

### Goals
- ✅ Validate 11ty can handle this scope
- ✅ Set up **Supabase Auth** for protected pages
- ✅ Create 3-5 real pages
- ✅ Test CMS workflow
- ✅ Benchmark build performance

**Timeline Update**: Added 2 days for Supabase Auth setup (replacing deprecated Netlify Identity)

### Tasks

#### 1. Initialize 11ty Project

```bash
cd apps
mkdir docs
cd docs
pnpm init
pnpm add @11ty/eleventy \
         @11ty/eleventy-plugin-syntaxhighlight \
         @11ty/eleventy-img \
         markdown-it \
         markdown-it-attrs \
         eleventy-plugin-toc
```

#### 2. Basic 11ty Configuration

**File: `apps/docs/.eleventy.js`**
```js
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const markdownIt = require("markdown-it");
const markdownItAttrs = require("markdown-it-attrs");

module.exports = function(eleventyConfig) {
  // Plugins
  eleventyConfig.addPlugin(syntaxHighlight);

  // Markdown configuration
  const md = markdownIt({ html: true, linkify: true })
    .use(markdownItAttrs);
  eleventyConfig.setLibrary("md", md);

  // Pass through assets
  eleventyConfig.addPassthroughCopy("public");
  eleventyConfig.addPassthroughCopy("admin");

  // Watch targets
  eleventyConfig.addWatchTarget("public/css/");

  return {
    dir: {
      input: ".",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
```

#### 3. Navigation Data Structure

**File: `apps/docs/_data/navigation.js`**
```js
module.exports = [
  {
    id: "home",
    label: "Home",
    href: "/",
    icon: "home"
  },
  {
    id: "brand-guidelines",
    label: "Brand Guidelines",
    href: "/brand-guidelines",
    icon: "palette",
    children: [
      { id: "logo-identity", label: "Logo & Identity", href: "/brand-guidelines/logo-identity" },
      { id: "typography", label: "Typography", href: "/brand-guidelines/typography" },
      { id: "color-palette", label: "Color Palette", href: "/brand-guidelines/color-palette" },
      { id: "iconography", label: "Iconography", href: "/brand-guidelines/iconography" },
      { id: "voice-tone", label: "Voice & Tone", href: "/brand-guidelines/voice-tone" },
      { id: "user-personas", label: "User Personas", href: "/brand-guidelines/user-personas" }
    ]
  },
  {
    id: "design-system",
    label: "Design System",
    href: "/design-system",
    icon: "layers",
    children: [
      { id: "design-tokens", label: "Design Tokens", href: "/design-system/design-tokens" },
      { id: "components", label: "Components", href: "/design-system/components" },
      { id: "patterns", label: "Patterns", href: "/design-system/patterns" },
      { id: "accessibility", label: "Accessibility", href: "/design-system/accessibility" }
    ]
  },
  {
    id: "documentation",
    label: "Documentation",
    href: "/documentation",
    icon: "book",
    children: [
      { id: "getting-started", label: "Getting Started", href: "/documentation/getting-started" },
      { id: "for-teams", label: "For Teams", href: "/documentation/for-teams" },
      { id: "for-partners", label: "For Partners", href: "/documentation/for-partners" },
      { id: "training", label: "Training", href: "/documentation/training" }
    ]
  },
  {
    id: "resources",
    label: "Resources",
    href: "/resources",
    icon: "folder",
    children: [
      { id: "for-designers", label: "For Designers", href: "/resources/designers", requiresAuth: true },
      { id: "for-developers", label: "For Developers", href: "/resources/developers", requiresAuth: true }
    ]
  },
  {
    id: "media-sales",
    label: "Media & Sales",
    href: "/media-sales",
    icon: "megaphone",
    children: [
      { id: "press-kits", label: "Press Kits", href: "/media-sales/press-kits" },
      { id: "sales-demos", label: "Sales Demos", href: "/media-sales/sales-demos" }
    ]
  },
  {
    id: "insights",
    label: "Insights",
    href: "/insights",
    icon: "lightbulb",
    children: [
      { id: "blog", label: "Blog", href: "/insights/blog" },
      { id: "authors", label: "Authors", href: "/insights/authors" }
    ]
  },
  {
    id: "careers",
    label: "Careers",
    href: "/careers",
    icon: "briefcase"
  },
  {
    id: "support",
    label: "Support",
    href: "/support",
    icon: "help"
  }
];
```

#### 4. Base Layout Template

**File: `apps/docs/_includes/layouts/base.njk`**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{ title }} | ClearCompany Design System</title>
  <meta name="description" content="{{ description or 'ClearCompany Design System documentation' }}">

  <!-- Design tokens CSS -->
  <link rel="stylesheet" href="/css/tokens.css">
  <link rel="stylesheet" href="/css/main.css">
</head>
<body>
  {% include "components/header.njk" %}

  <div class="layout">
    {% include "components/sidebar.njk" %}

    <main class="main-content">
      {% if requiresAuth %}
      <div class="auth-notice">
        <p>This page requires authentication. <a href="/login">Sign in</a> to continue.</p>
      </div>
      {% endif %}

      {% block content %}
      {{ content | safe }}
      {% endblock %}
    </main>
  </div>

  {% include "components/footer.njk" %}

  <script src="/js/main.js"></script>

  <!-- Supabase Auth Check for Protected Pages -->
  <script type="module" src="/js/auth-check.js"></script>
</body>
</html>
```

#### 5. Sidebar Navigation Component

**File: `apps/docs/_includes/components/sidebar.njk`**
```html
<aside class="sidebar">
  <nav class="sidebar-nav">
    {% for section in navigation %}
    <div class="nav-section" data-nav-id="{{ section.id }}">
      <a href="{{ section.href }}" class="nav-link{% if page.url == section.href %} active{% endif %}">
        <span class="nav-icon">{{ section.icon }}</span>
        <span class="nav-label">{{ section.label }}</span>
        {% if section.children %}
        <span class="nav-toggle">▼</span>
        {% endif %}
      </a>

      {% if section.children %}
      <div class="nav-children">
        {% for child in section.children %}
        <a href="{{ child.href }}" class="nav-child-link{% if page.url == child.href %} active{% endif %}">
          {{ child.label }}
          {% if child.requiresAuth %}
          <span class="auth-badge">🔒 Login Required</span>
          {% endif %}
        </a>
        {% endfor %}
      </div>
      {% endif %}
    </div>
    {% endfor %}
  </nav>
</aside>
```

#### 6. Placeholder Template

**File: `apps/docs/_includes/layouts/placeholder.njk`**
```html
---
layout: layouts/base.njk
---

<div class="placeholder-page">
  <div class="placeholder-icon">🚧</div>
  <h1>{{ title or "Coming Soon" }}</h1>
  <p class="placeholder-message">
    This section is currently under construction. Check back soon for {{ section or "content" }}.
  </p>

  {% if relatedPages %}
  <div class="placeholder-related">
    <h2>In the meantime, check out:</h2>
    <ul>
      {% for page in relatedPages %}
      <li><a href="{{ page.href }}">{{ page.label }}</a></li>
      {% endfor %}
    </ul>
  </div>
  {% endif %}

  <a href="/" class="button">Return Home</a>
</div>
```

#### 7. Supabase Authentication Setup ⭐ **UPDATED**

**Step 1: Install Supabase Client**

```bash
cd apps/docs
pnpm add @supabase/supabase-js
```

**Step 2: Environment Variables**

**File: `.env` (DO NOT COMMIT - add to .gitignore)**
```env
VITE_SUPABASE_URL=https://onhughhyuyikuiewwyet.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9uaHVnaGh5dXlpa3VpZXd3eWV0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1NjA4OTEsImV4cCI6MjA3ODEzNjg5MX0.6dZbJ-9x0biNW6ioxRkyfFBMrxXlRIBKpxcT1EYY8P4
```

**File: `.env.example` (safe to commit)**
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Step 3: Supabase Client Setup**

**File: `apps/docs/public/js/supabase-client.js`**
```js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://onhughhyuyikuiewwyet.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

**Step 4: Auth Check for Protected Pages**

**File: `apps/docs/public/js/auth-check.js`**
```js
import { supabase } from './supabase-client.js'

// Pages that require authentication
const protectedPaths = [
  '/resources/designers',
  '/resources/developers'
]

async function checkAuth() {
  const currentPath = window.location.pathname

  // Check if current page is protected
  const isProtected = protectedPaths.some(path =>
    currentPath.startsWith(path)
  )

  if (!isProtected) return

  // Get current user
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    // Redirect to login, save intended destination
    sessionStorage.setItem('redirectAfterLogin', currentPath)
    window.location.href = '/login'
    return
  }

  // Optional: Check user role
  const { data: roles } = await supabase
    .from('user_roles')
    .select('role')
    .eq('user_id', user.id)

  const userRoles = roles?.map(r => r.role) || []

  if (currentPath.startsWith('/resources/designers') && !userRoles.includes('designer') && !userRoles.includes('admin')) {
    window.location.href = '/403' // Forbidden
  }

  if (currentPath.startsWith('/resources/developers') && !userRoles.includes('developer') && !userRoles.includes('admin')) {
    window.location.href = '/403'
  }
}

// Run on page load
checkAuth()
```

**Step 5: Database Schema (Run in Supabase SQL Editor)**

```sql
-- Create user_roles table
CREATE TABLE user_roles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT CHECK (role IN ('designer', 'developer', 'admin', 'public')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, role)
);

-- Enable Row Level Security
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read their own roles
CREATE POLICY "Users can read own roles"
  ON user_roles
  FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Only admins can insert/update roles
CREATE POLICY "Only admins can manage roles"
  ON user_roles
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );
```

**Step 6: Login Page**

**File: `apps/docs/pages/login.njk`**
```html
---
layout: layouts/base.njk
title: Login
---

<div class="login-page">
  <h1>Login to Access Resources</h1>

  <div class="login-form">
    <input type="email" id="email" placeholder="Email">
    <input type="password" id="password" placeholder="Password">
    <button id="login-btn">Sign In</button>
    <button id="google-login-btn">Sign in with Google</button>
  </div>

  <div id="error-message"></div>
</div>

<script type="module">
  import { supabase } from '/js/supabase-client.js'

  document.getElementById('login-btn').addEventListener('click', async () => {
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      document.getElementById('error-message').textContent = error.message
    } else {
      // Redirect to intended page
      const redirect = sessionStorage.getItem('redirectAfterLogin') || '/'
      window.location.href = redirect
    }
  })

  document.getElementById('google-login-btn').addEventListener('click', async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + '/auth/callback'
      }
    })
  })
</script>
```

**File: `netlify.toml`** (in root) - No special auth config needed!
```toml
[build]
  base = "apps/docs"
  command = "pnpm exec eleventy"
  publish = "_site"

[build.environment]
  NODE_VERSION = "22"
```

#### 8. Decap CMS Configuration

**Important**: Decap CMS uses **GitHub OAuth** for content author authentication (separate from Supabase Auth which is for site visitors).

**File: `apps/docs/admin/index.html`**
```html
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Content Manager</title>
</head>
<body>
  <script src="https://unpkg.com/decap-cms@^3.0.0/dist/decap-cms.js"></script>
</body>
</html>
```

**File: `apps/docs/admin/config.yml`**
```yaml
backend:
  name: git-gateway
  branch: master

media_folder: "apps/docs/public/images/uploads"
public_folder: "/images/uploads"

collections:
  # Brand Guidelines
  - name: "brand-guidelines"
    label: "Brand Guidelines"
    folder: "content/brand-guidelines"
    create: true
    slug: "{{slug}}"
    fields:
      - {label: "Title", name: "title", widget: "string"}
      - {label: "Summary", name: "summary", widget: "text", required: false}
      - {label: "Order", name: "order", widget: "number", default: 0}
      - {label: "Body", name: "body", widget: "markdown"}
      - {label: "Last Updated", name: "date", widget: "datetime"}

  # Design System
  - name: "design-system"
    label: "Design System"
    folder: "content/design-system"
    create: true
    slug: "{{slug}}"
    fields:
      - {label: "Title", name: "title", widget: "string"}
      - {label: "Category", name: "category", widget: "select", options: ["tokens", "components", "patterns", "accessibility"]}
      - {label: "Summary", name: "summary", widget: "text"}
      - {label: "Body", name: "body", widget: "markdown"}
      - {label: "Related Components", name: "related", widget: "list", required: false}

  # Documentation
  - name: "documentation"
    label: "Documentation"
    folder: "content/documentation"
    create: true
    slug: "{{fields.section}}/{{slug}}"
    fields:
      - {label: "Title", name: "title", widget: "string"}
      - {label: "Section", name: "section", widget: "select", options: ["getting-started", "for-teams", "for-partners", "training"]}
      - {label: "Summary", name: "summary", widget: "text"}
      - {label: "Body", name: "body", widget: "markdown"}

  # Blog
  - name: "blog"
    label: "Blog"
    folder: "content/blog"
    create: true
    slug: "{{year}}-{{month}}-{{day}}-{{slug}}"
    fields:
      - {label: "Title", name: "title", widget: "string"}
      - {label: "Publish Date", name: "date", widget: "datetime"}
      - {label: "Author", name: "author", widget: "relation", collection: "authors", search_fields: ["name"], value_field: "name", display_fields: ["name"]}
      - {label: "Summary", name: "summary", widget: "text"}
      - {label: "Featured Image", name: "image", widget: "image", required: false}
      - {label: "Tags", name: "tags", widget: "list", required: false}
      - {label: "Body", name: "body", widget: "markdown"}
      - {label: "Draft", name: "draft", widget: "boolean", default: true}

  # Authors (for blog)
  - name: "authors"
    label: "Authors"
    folder: "content/authors"
    create: true
    slug: "{{slug}}"
    fields:
      - {label: "Name", name: "name", widget: "string"}
      - {label: "Bio", name: "bio", widget: "text"}
      - {label: "Avatar", name: "avatar", widget: "image"}
      - {label: "Role", name: "role", widget: "string"}
      - {label: "Social Links", name: "social", widget: "object", fields: [
          {label: "Twitter", name: "twitter", widget: "string", required: false},
          {label: "LinkedIn", name: "linkedin", widget: "string", required: false},
          {label: "GitHub", name: "github", widget: "string", required: false}
        ]}
```

#### 9. Sample Content Pages

Create 3-5 sample pages to test:

**File: `content/brand-guidelines/color-palette.md`**
```markdown
---
title: Color Palette
summary: Our color system ensures consistency and accessibility across all touchpoints.
order: 3
date: 2025-01-15
layout: layouts/content.njk
---

## Primary Colors

Our primary color palette defines the ClearCompany brand identity.

### Blue (Primary)
- **Hex**: #0066CC
- **Usage**: Primary actions, links, key UI elements
- **WCAG AA**: Passes contrast requirements on white background

### Gray (Neutral)
- **Hex**: #6C757D
- **Usage**: Secondary text, borders, backgrounds
- **WCAG AA**: Passes for large text

## Usage Guidelines

### Do's
- Use primary blue for call-to-action buttons
- Maintain sufficient contrast ratios
- Test colors with accessibility tools

### Don'ts
- Don't use primary colors for backgrounds
- Avoid low-contrast color combinations
- Don't deviate from defined palette

## Accessibility

All color combinations have been tested to meet WCAG 2.1 Level AA standards.
```

**File: `content/documentation/getting-started.md`**
```markdown
---
title: Getting Started
section: getting-started
summary: Learn how to integrate the ClearCompany Design System into your project.
layout: layouts/content.njk
---

## Installation

Install the ClearCo UI package:

\`\`\`bash
npm install @clearcompany/clearco-ui
\`\`\`

## Basic Setup

Import the theme provider and styles:

\`\`\`jsx
import { ThemeProvider } from '@clearcompany/clearco-ui';
import '@clearcompany/clearco-ui/lib/main.css';

function App() {
  return (
    <ThemeProvider>
      <YourApp />
    </ThemeProvider>
  );
}
\`\`\`

## Next Steps

- [Browse Components](/design-system/components)
- [Review Guidelines](/brand-guidelines)
- [Join the Team](/support)
```

#### 10. Development Commands

**Update `apps/docs/package.json`:**
```json
{
  "name": "docs",
  "version": "1.0.0",
  "scripts": {
    "dev": "eleventy --serve --quiet",
    "build": "eleventy",
    "debug": "DEBUG=Eleventy* eleventy"
  },
  "dependencies": {
    "@11ty/eleventy": "^3.0.0",
    "@11ty/eleventy-plugin-syntaxhighlight": "^5.0.0",
    "@11ty/eleventy-img": "^4.0.0",
    "markdown-it": "^14.0.0",
    "markdown-it-attrs": "^4.1.6",
    "eleventy-plugin-toc": "^1.1.5",
    "decap-cms-app": "^3.0.0"
  }
}
```

### Phase 0 Success Criteria

- ✅ 11ty builds in <5 seconds
- ✅ Navigation renders from data file
- ✅ 3-5 pages display correctly
- ✅ Decap CMS loads at `/admin`
- ✅ Can create/edit content via CMS
- ✅ **Supabase Auth protects Designer/Developer Resources**
- ✅ **Login/signup pages work correctly**
- ✅ **User roles are enforced**
- ✅ Placeholder template works

---

## Phase 1: Full Navigation + Placeholders (Weeks 4-5)

### Goal
Create all 135-235 page routes with placeholder content

### Strategy: Auto-generate Placeholder Pages

**File: `apps/docs/_data/placeholders.js`**
```js
const navigation = require('./navigation');

// Flatten navigation tree to get all routes
function flattenNav(navItems, parent = null) {
  let routes = [];

  navItems.forEach(item => {
    routes.push({
      slug: item.href.replace(/^\//, ''),
      title: item.label,
      section: parent ? parent.label : 'General',
      requiresAuth: item.requiresAuth || false
    });

    if (item.children) {
      routes = routes.concat(flattenNav(item.children, item));
    }
  });

  return routes;
}

module.exports = flattenNav(navigation);
```

**File: `apps/docs/pages/placeholder-generator.njk`**
```
---
pagination:
  data: placeholders
  size: 1
  alias: page
permalink: "{{ page.slug }}/index.html"
layout: layouts/placeholder.njk
title: "{{ page.title }}"
section: "{{ page.section }}"
requiresAuth: "{{ page.requiresAuth }}"
---
```

This auto-generates all placeholder pages from navigation structure!

### Search Implementation (Pagefind)

```bash
pnpm add pagefind
```

**Update `apps/docs/package.json`:**
```json
{
  "scripts": {
    "build": "eleventy && pagefind --site _site"
  }
}
```

**Add search UI** (`apps/docs/_includes/components/search.njk`):
```html
<div class="search-container">
  <div id="search"></div>
</div>

<script>
  window.addEventListener('DOMContentLoaded', () => {
    new PagefindUI({
      element: "#search",
      showSubResults: true,
      showImages: false
    });
  });
</script>
```

---

## Phase 2: Priority Content (Weeks 6-9)

### Content Priority Matrix

| Priority | Section | Pages | Reason |
|----------|---------|-------|--------|
| **P0** (Week 6) | Getting Started | 5 | First thing users need |
| **P0** | Brand Guidelines | 6 | Core identity docs |
| **P1** (Week 7) | Design Tokens | 3 | Foundation for components |
| **P1** | Top 10 Components | 10 | Most-used components |
| **P2** (Week 8) | Accessibility | 3 | Critical for compliance |
| **P2** | Blog setup + 3 posts | 4 | Demonstrate platform |
| **P3** (Week 9) | Remaining sections | 20-30 | Fill in gaps |

### Content Migration Workflow

1. **Developer**: Convert placeholder to real template
2. **Content team**: Create content in CMS
3. **Developer**: Review + approve PR
4. **Auto-deploy**: Netlify builds + deploys

### Blog Template

**File: `apps/docs/_includes/layouts/blog-list.njk`**
```html
---
layout: layouts/base.njk
---

<div class="blog-header">
  <h1>{{ title }}</h1>
  <p>{{ description }}</p>
</div>

<div class="blog-grid">
  {% for post in collections.blog | reverse %}
    {% if not post.data.draft %}
    <article class="blog-card">
      {% if post.data.image %}
      <img src="{{ post.data.image }}" alt="{{ post.data.title }}" class="blog-card-image">
      {% endif %}

      <div class="blog-card-content">
        <h2 class="blog-card-title">
          <a href="{{ post.url }}">{{ post.data.title }}</a>
        </h2>

        <div class="blog-card-meta">
          <time datetime="{{ post.data.date }}">
            {{ post.data.date | date: "%B %d, %Y" }}
          </time>
          <span class="separator">•</span>
          <span>{{ post.data.author }}</span>
        </div>

        <p class="blog-card-summary">{{ post.data.summary }}</p>

        {% if post.data.tags %}
        <div class="blog-card-tags">
          {% for tag in post.data.tags %}
          <a href="/blog/tag/{{ tag | slug }}/" class="tag">{{ tag }}</a>
          {% endfor %}
        </div>
        {% endif %}

        <a href="{{ post.url }}" class="blog-card-link">Read more →</a>
      </div>
    </article>
    {% endif %}
  {% endfor %}
</div>

{% include "components/pagination.njk" %}
```

---

## Phase 3: React Integration (Weeks 10-11)

### Option A: Iframe Embed (Recommended for MVP)

**In 11ty page** (`apps/docs/pages/components.njk`):
```html
---
layout: layouts/base.njk
title: Component Playground
description: Interactive showcase of all ClearCo UI components
---

<div class="component-playground-embed">
  <iframe
    src="https://components.clearcompany-design.com"
    title="Component Playground"
    frameborder="0"
    class="playground-iframe">
  </iframe>
</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/iframe-resizer/4.3.2/iframeResizer.min.js"></script>
<script>
  iFrameResize({
    log: false,
    checkOrigin: false
  }, '.playground-iframe');
</script>
```

**React app deployment:**
```bash
# Build React component playground separately
cd apps/components
pnpm build

# Deploy to subdomain or path
netlify deploy --dir=dist --site=components
```

### Option B: Client-Side Mount (More Integrated)

**In 11ty:**
```html
<div id="component-root"></div>
<script src="/js/components-bundle.js"></script>
```

Build React as UMD bundle, include in 11ty output.

---

## Phase 4: Enhancement (Weeks 12+)

### Performance Optimizations

1. **Image optimization:**
```js
// In .eleventy.js
const Image = require("@11ty/eleventy-img");

eleventyConfig.addShortcode("image", async function(src, alt) {
  let metadata = await Image(src, {
    widths: [300, 600, 1200],
    formats: ["webp", "jpeg"],
    outputDir: "./_site/images/"
  });

  return Image.generateHTML(metadata, {
    alt,
    sizes: "(max-width: 600px) 300px, (max-width: 1200px) 600px, 1200px",
    loading: "lazy",
    decoding: "async"
  });
});
```

2. **Critical CSS:**
```bash
pnpm add critical
```

3. **Service Worker** (offline docs):
```js
// public/sw.js
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('docs-v1').then(cache => {
      return cache.addAll([
        '/',
        '/css/main.css',
        '/js/main.js'
      ]);
    })
  );
});
```

### SEO Enhancements

**Sitemap** (automatic in 11ty):
```js
// In .eleventy.js
eleventyConfig.addPlugin(require("@11ty/eleventy-plugin-sitemap"), {
  sitemap: {
    hostname: "https://design.clearcompany.com"
  }
});
```

**RSS Feed:**
```njk
---
permalink: /feed.xml
---
<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>ClearCompany Design System Blog</title>
  <link href="https://design.clearcompany.com/feed.xml" rel="self"/>
  <updated>{{ collections.blog | last | date }}</updated>

  {% for post in collections.blog | reverse %}
  <entry>
    <title>{{ post.data.title }}</title>
    <link href="https://design.clearcompany.com{{ post.url }}"/>
    <updated>{{ post.data.date }}</updated>
    <summary>{{ post.data.summary }}</summary>
  </entry>
  {% endfor %}
</feed>
```

---

## Design Token Extraction

### Goal: Share styles between 11ty and React

**File: `packages/design-tokens/tokens.json`**
```json
{
  "color": {
    "primary": "#0066CC",
    "secondary": "#6C757D",
    "success": "#28A745",
    "danger": "#DC3545",
    "warning": "#FFC107",
    "info": "#17A2B8"
  },
  "typography": {
    "fontFamily": {
      "base": "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      "heading": "'Inter', sans-serif",
      "mono": "'Fira Code', monospace"
    },
    "fontSize": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "base": "1rem",
      "lg": "1.125rem",
      "xl": "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem"
    }
  },
  "spacing": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    "md": "1rem",
    "lg": "1.5rem",
    "xl": "2rem",
    "2xl": "3rem"
  }
}
```

**Build script** (`packages/design-tokens/build.js`):
```js
const fs = require('fs');
const tokens = require('./tokens.json');

// Generate CSS variables
let css = ':root {\n';

function flatten(obj, prefix = '') {
  for (const [key, value] of Object.entries(obj)) {
    const varName = prefix + key;
    if (typeof value === 'object') {
      flatten(value, `${varName}-`);
    } else {
      css += `  --cc-${varName}: ${value};\n`;
    }
  }
}

flatten(tokens);
css += '}';

fs.writeFileSync('./css/tokens.css', css);
console.log('Design tokens generated!');
```

**Usage in 11ty:**
```css
.button-primary {
  background: var(--cc-color-primary);
  font-family: var(--cc-typography-fontFamily-base);
  padding: var(--cc-spacing-md) var(--cc-spacing-lg);
}
```

**Usage in React:**
```jsx
import '../../../packages/design-tokens/css/tokens.css';

const Button = () => (
  <button style={{
    background: 'var(--cc-color-primary)'
  }}>
    Click me
  </button>
);
```

---

## Training Materials for Content Authors

### CMS Quick Start Guide

**File: `docs/CMS_TRAINING.md`**
```markdown
# Decap CMS Quick Start Guide

## Accessing the CMS

1. Visit: https://design.clearcompany.com/admin
2. Click "Login with GitHub"
3. Authorize the application
4. You'll be redirected to the CMS dashboard

**Note**: CMS access is controlled via GitHub team membership, not Supabase Auth (which is for site visitors).

## Creating a New Page

1. Click "New [Section]" (e.g., "New Documentation")
2. Fill in:
   - **Title**: Page heading
   - **Summary**: Brief description (shown in search)
   - **Body**: Main content (use markdown)
3. Click "Save" (saves as draft)
4. Click "Publish" when ready

## Writing in Markdown

### Headers
# Main Header (H1)
## Section Header (H2)
### Subsection (H3)

### Lists
- Bullet point
- Another point

1. Numbered item
2. Another item

### Links
[Link text](https://example.com)

### Images
Upload via media button, then:
![Alt text](image-url.jpg)

### Code
\`inline code\`

\`\`\`javascript
// Code block
const hello = 'world';
\`\`\`

## Workflow

1. **Draft**: Work in progress, not visible on site
2. **In Review**: Request review from team
3. **Publish**: Goes live immediately
4. **Update**: Edit published page, changes go live

## Best Practices

- Write clear, concise titles
- Add summaries for all pages (helps with search)
- Use headers to structure content
- Include alt text for images (accessibility!)
- Preview before publishing
- Check spelling/grammar
```

---

## Risk Mitigation Strategies

### Risk 1: Authentication Complexity
**Mitigation**: Use Supabase Auth (managed service with generous free tier), avoid custom auth implementation

### Risk 2: Design Inconsistency
**Mitigation**: Extract design tokens to shared package, enforce in CI

### Risk 3: Build Time Degradation
**Mitigation**: Monitor builds, set 30s alert, optimize images

### Risk 4: Content Author Confusion
**Mitigation**: In-person training + written docs + practice environment

### Risk 5: React/11ty Integration Issues
**Mitigation**: Start with iframe (simple), migrate to islands if needed

---

## Success Metrics

### Technical
- [ ] Build time <30 seconds for all 200+ pages
- [ ] Lighthouse Performance score >90
- [ ] Lighthouse SEO score >95
- [ ] Lighthouse Accessibility score >95
- [ ] Zero console errors
- [ ] All links valid (no 404s)

### Content
- [ ] All 135-235 pages have content (no placeholders)
- [ ] 10+ blog posts published
- [ ] 5+ authors onboarded
- [ ] Search returns relevant results

### User Experience
- [ ] Content authors can publish without developer help
- [ ] Publish time <60 seconds (commit → live)
- [ ] Mobile-responsive navigation
- [ ] Keyboard navigation works
- [ ] Screen readers can navigate

---

## Timeline Summary

| Phase | Duration | Key Deliverables |
|-------|----------|------------------|
| Phase 0: POC | 3 weeks | 11ty + auth + CMS working |
| Phase 1: Navigation | 2 weeks | Full IA + placeholders + search |
| Phase 2: Content | 4 weeks | 30-50 priority pages + blog |
| Phase 3: React | 2 weeks | Component playground integrated |
| Phase 4: Polish | Ongoing | Performance + SEO + enhancements |

**Total**: 12 weeks core + ongoing content fillout

---

## Next Steps

1. **Review this plan** with team
2. **Get approval** for timeline/budget
3. **Set up git branch**: `git checkout -b feature/11ty-migration`
4. **Start Phase 0**: Initialize 11ty project
5. **Schedule check-in** after Phase 0 (Week 3)

---

## Questions / Decisions Needed

- [ ] Confirm Netlify as hosting platform
- [ ] Confirm authentication requirements (roles, permissions)
- [ ] Prioritize content sections (which pages first?)
- [ ] Design review process (who approves styles?)
- [ ] Content review process (who approves content?)
- [ ] Launch date target
- [ ] Budget for developer time (110-170 hours)

---

## Resources

- 11ty Docs: https://www.11ty.dev/docs/
- Decap CMS Docs: https://decapcms.org/docs/
- Supabase Auth Docs: https://supabase.com/docs/guides/auth
- Supabase Dashboard: https://supabase.com/dashboard
- Pagefind Docs: https://pagefind.app/
- Design Tokens: https://designtokens.org/

---

**Document Version**: 1.0
**Last Updated**: 2025-11-07
**Owner**: Development Team
**Status**: Ready for Implementation
