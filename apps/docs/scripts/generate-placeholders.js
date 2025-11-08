#!/usr/bin/env node

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const navigation = [
  {
    id: "brand-guidelines",
    label: "Brand Guidelines",
    href: "/brand-guidelines",
    description: "Visual identity standards, logo usage, typography, and brand voice guidelines.",
    children: [
      { id: "logo-identity", label: "Logo & Identity", href: "/brand-guidelines/logo-identity", description: "Guidelines for logo usage, spacing, colors, and variations." },
      { id: "typography", label: "Typography", href: "/brand-guidelines/typography", description: "Font families, sizes, weights, and typography best practices." },
      { id: "color-palette", label: "Color Palette", href: "/brand-guidelines/color-palette", description: "Brand colors, color meanings, and accessibility guidelines.", skip: true },
      { id: "iconography", label: "Iconography", href: "/brand-guidelines/iconography", description: "Icon style, usage guidelines, and icon library." },
      { id: "voice-tone", label: "Voice & Tone", href: "/brand-guidelines/voice-tone", description: "Brand voice, tone guidelines, and messaging principles." },
      { id: "user-personas", label: "User Personas", href: "/brand-guidelines/user-personas", description: "Target audience profiles and user journey insights." }
    ]
  },
  {
    id: "design-system",
    label: "Design System",
    href: "/design-system",
    description: "Reusable components, design tokens, patterns, and accessibility standards.",
    children: [
      { id: "design-tokens", label: "Design Tokens", href: "/design-system/design-tokens", description: "Design tokens and theme configuration.", skip: true },
      { id: "components", label: "Components", href: "/design-system/components", description: "Reusable UI components with code examples and usage guidelines." },
      { id: "patterns", label: "Patterns", href: "/design-system/patterns", description: "Common UI patterns and interaction design guidelines." },
      { id: "accessibility", label: "Accessibility", href: "/design-system/accessibility", description: "WCAG compliance, keyboard navigation, and inclusive design principles." }
    ]
  },
  {
    id: "documentation",
    label: "Documentation",
    href: "/documentation",
    description: "Getting started guides, team resources, and training materials.",
    children: [
      { id: "getting-started", label: "Getting Started", href: "/documentation/getting-started", description: "Quick start guide for new users.", skip: true },
      { id: "for-teams", label: "For Teams", href: "/documentation/for-teams", description: "Resources and guidelines for internal teams." },
      { id: "for-partners", label: "For Partners", href: "/documentation/for-partners", description: "Partner integration guides and collaboration tools." },
      { id: "training", label: "Training", href: "/documentation/training", description: "Training materials, videos, and learning resources." }
    ]
  },
  {
    id: "resources",
    label: "Resources",
    href: "/resources",
    description: "Design files, developer tools, and downloadable assets.",
    children: [
      { id: "for-designers", label: "For Designers", href: "/resources/designers", description: "Figma libraries, design files, and templates.", requiresAuth: true },
      { id: "for-developers", label: "For Developers", href: "/resources/developers", description: "Code repositories, API documentation, and developer tools.", requiresAuth: true }
    ]
  },
  {
    id: "media-sales",
    label: "Media & Sales",
    href: "/media-sales",
    description: "Press kits, media assets, and sales enablement materials.",
    children: [
      { id: "press-kits", label: "Press Kits", href: "/media-sales/press-kits", description: "Logo files, brand assets, and media resources." },
      { id: "sales-demos", label: "Sales Demos", href: "/media-sales/sales-demos", description: "Product demos, screenshots, and sales collateral." }
    ]
  },
  {
    id: "insights",
    label: "Insights",
    href: "/insights",
    description: "Blog posts, articles, and thought leadership from our team.",
    children: [
      { id: "blog", label: "Blog", href: "/insights/blog", description: "Latest articles, updates, and insights." },
      { id: "authors", label: "Authors", href: "/insights/authors", description: "Meet our team of writers and contributors." }
    ]
  },
  {
    id: "careers",
    label: "Careers",
    href: "/careers",
    description: "Join our team! Explore open positions and learn about our culture."
  },
  {
    id: "support",
    label: "Support",
    href: "/support",
    description: "Get help, submit feedback, and connect with our support team."
  }
];

async function createPage(filePath, frontmatter, content) {
  const dir = path.dirname(filePath);
  await fs.mkdir(dir, { recursive: true });

  const fileContent = `---
${Object.entries(frontmatter).map(([key, value]) => {
  if (typeof value === 'string') {
    return `${key}: "${value}"`;
  }
  return `${key}: ${value}`;
}).join('\n')}
---

${content}
`;

  await fs.writeFile(filePath, fileContent, 'utf-8');
  console.log(`Created: ${filePath}`);
}

async function generatePages() {
  const pagesDir = path.join(__dirname, '..', 'pages');

  for (const section of navigation) {
    // Create parent page
    const parentPath = path.join(pagesDir, `${section.id}.njk`);

    const parentFrontmatter = {
      layout: 'layouts/base.njk',
      title: section.label,
      description: section.description,
      permalink: `${section.href}/`
    };

    const parentContent = `<h1>${section.label}</h1>
<p class="lead">${section.description}</p>

${section.children ? `<div class="card-grid">
${section.children.map(child => `  <div class="card">
    <h3><a href="${child.href}">${child.label}</a></h3>
    <p>${child.description}</p>
  </div>`).join('\n')}
</div>` : '<p>Content coming soon. Check back for updates.</p>'}
`;

    await createPage(parentPath, parentFrontmatter, parentContent);

    // Create child pages
    if (section.children) {
      for (const child of section.children) {
        if (child.skip) {
          console.log(`Skipped: ${child.href} (already exists)`);
          continue;
        }

        const childPathParts = child.href.split('/').filter(p => p);
        const childPath = path.join(pagesDir, ...childPathParts.slice(0, -1), `${childPathParts[childPathParts.length - 1]}.md`);

        const childFrontmatter = {
          layout: 'layouts/base.njk',
          title: child.label,
          description: child.description,
          permalink: `${child.href}/`,
          ...(child.requiresAuth && { requiresAuth: true })
        };

        const childContent = `# ${child.label}

${child.description}

## Overview

This page is currently under development. Content will be added soon.

## Key Features

- Feature 1
- Feature 2
- Feature 3

## Getting Started

Check back soon for detailed information and resources.
`;

        await createPage(childPath, childFrontmatter, childContent);
      }
    }
  }

  console.log('\n✅ All placeholder pages generated successfully!');
  console.log('📝 Run "pnpm build" to build the site with new pages.');
}

generatePages().catch(console.error);
