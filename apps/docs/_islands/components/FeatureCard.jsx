import React from 'react';
import { Icon } from './Icon';

/**
 * Feature Card component with icon
 * Used on homepage to showcase different sections
 */
export function FeatureCard({ icon, title, description, href, linkText = 'Explore' }) {
  return (
    <div
      style={{
        padding: 'var(--mantine-spacing-lg)',
        border: '1px solid var(--mantine-color-default-border)',
        borderRadius: 'var(--mantine-radius-md)',
        background: 'var(--mantine-color-body)'
      }}
    >
      <div
        style={{
          fontSize: '3rem',
          marginBottom: 'var(--mantine-spacing-sm)',
          color: 'var(--mantine-color-blue-6)',
          display: 'flex',
          alignItems: 'center',
          height: '60px'
        }}
      >
        <Icon name={icon} size={48} stroke={1.5} ariaLabel={`${title} icon`} />
      </div>
      <h3>{title}</h3>
      <p style={{ color: 'var(--mantine-color-gray-7)' }}>{description}</p>
      <div style={{ marginTop: 'var(--mantine-spacing-md)' }}>
        <ui-button variant="light" component="a" href={href}>
          {linkText}
        </ui-button>
      </div>
    </div>
  );
}

export default FeatureCard;
