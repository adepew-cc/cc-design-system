import { Link } from 'react-router-dom';
import { Button, Badge } from '@clearcompany/clearco-ui';

export function HomePage() {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '3rem 1rem' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        {/* Hero Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', textAlign: 'center', padding: '3rem 0' }}>
          <Badge size="lg" variant="light" color="info">
            Welcome to
          </Badge>
          <h1 style={{ fontSize: '3rem', fontWeight: 700, margin: 0 }}>
            ClearCompany Design System
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#868e96', maxWidth: 700, margin: 0 }}>
            A comprehensive collection of reusable components, design tokens, and guidelines 
            that help teams build consistent, accessible, and high-quality user experiences.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <Link to="/get-started/introduction" style={{ textDecoration: 'none' }}>
              <Button>
                Get Started
              </Button>
            </Link>
            <Link to="/components" style={{ textDecoration: 'none' }}>
              <Button variant="secondary">
                View Components
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
          <div style={{ padding: '1.5rem', border: '1px solid #dee2e6', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ fontSize: '3rem' }}>🎨</div>
              <h3 style={{ fontSize: '1.25rem', margin: 0 }}>
                Design Tokens
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#868e96', margin: 0 }}>
                Centralized design decisions for colors, typography, spacing, and more.
              </p>
            </div>
          </div>

          <div style={{ padding: '1.5rem', border: '1px solid #dee2e6', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ fontSize: '3rem' }}>🧩</div>
              <h3 style={{ fontSize: '1.25rem', margin: 0 }}>
                Component Library
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#868e96', margin: 0 }}>
                Production-ready React components built with TypeScript and accessibility in mind.
              </p>
            </div>
          </div>

          <div style={{ padding: '1.5rem', border: '1px solid #dee2e6', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ fontSize: '3rem' }}>📐</div>
              <h3 style={{ fontSize: '1.25rem', margin: 0 }}>
                Design Resources
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#868e96', margin: 0 }}>
                Access Figma libraries, templates, and design files to kickstart your projects.
              </p>
            </div>
          </div>

          <div style={{ padding: '1.5rem', border: '1px solid #dee2e6', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ fontSize: '3rem' }}>📖</div>
              <h3 style={{ fontSize: '1.25rem', margin: 0 }}>
                Guidelines
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#868e96', margin: 0 }}>
                Comprehensive documentation covering accessibility, content design, and patterns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

