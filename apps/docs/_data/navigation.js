export default [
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
      { id: "accessibility", label: "Accessibility", href: "/design-system/accessibility" },
      { id: "roadmap", label: "ClearCo UI Roadmap", href: "/roadmap" }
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
