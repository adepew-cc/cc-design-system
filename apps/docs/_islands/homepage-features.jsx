import React from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@clearcompany/clearco-ui';
import { FeatureCard } from './components/FeatureCard';

const features = [
  {
    icon: 'Palette',
    title: 'Brand Guidelines',
    description: 'Logo, typography, colors, and visual identity standards',
    href: '/brand-guidelines/color-palette',
    linkText: 'Explore'
  },
  {
    icon: 'Stack',
    title: 'Design System',
    description: 'Components, patterns, and design tokens for consistent UI',
    href: '/design-system/design-tokens',
    linkText: 'View Components'
  },
  {
    icon: 'Book',
    title: 'Documentation',
    description: 'Getting started guides and team resources',
    href: '/documentation/getting-started',
    linkText: 'Get Started'
  },
  {
    icon: 'Briefcase',
    title: 'Resources',
    description: 'Design files, developer tools, and technical documentation',
    href: '/resources/designers',
    linkText: 'Browse Resources'
  }
];

export function HomepageFeatures() {
  return (
    <ThemeProvider>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 'var(--mantine-spacing-lg)',
          marginTop: 'var(--mantine-spacing-xl)'
        }}
      >
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </ThemeProvider>
  );
}

export function hydrateHomepageFeatures(element) {
  const root = createRoot(element);
  root.render(<HomepageFeatures />);
}

export default HomepageFeatures;
