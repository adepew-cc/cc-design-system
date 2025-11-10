import React from 'react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <div
      style={{
        padding: 'var(--mantine-spacing-xl)',
        textAlign: 'center',
        color: 'var(--mantine-color-dimmed)'
      }}
    >
      <p style={{ margin: 0 }}>
        &copy; {currentYear} ClearCompany. All rights reserved.
      </p>
      <p
        style={{
          fontSize: 'var(--mantine-font-size-xs)',
          marginTop: 'var(--mantine-spacing-sm)',
          marginBottom: 0
        }}
      >
        Built with 11ty + Supabase
      </p>
    </div>
  );
}

export default Footer;
