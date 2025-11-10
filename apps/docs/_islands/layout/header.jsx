import React from 'react';
import { Burger, Button } from '@clearcompany/clearco-ui';
import '@clearcompany/clearco-ui/lib/main.css';
import { SearchTrigger } from './search-trigger';

export function Header({
  title = 'ClearCompany Design System',
  mobileOpened = false,
  onToggleMobile = () => {},
  showBurger = true
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        height: '100%',
        padding: '0 var(--mantine-spacing-xl)',
        gap: 'var(--mantine-spacing-md)'
      }}
    >
      {/* Burger menu for mobile */}
      {showBurger && (
        <Burger
          opened={mobileOpened}
          onClick={onToggleMobile}
          size="sm"
          aria-label="Toggle navigation"
          style={{ display: 'none' }}
          className="mobile-burger"
        />
      )}

      {/* Logo/Title */}
      <h1
        style={{
          fontSize: '1.25rem',
          fontWeight: 600,
          margin: 0,
          whiteSpace: 'nowrap'
        }}
      >
        <a
          href="/"
          style={{
            color: 'inherit',
            textDecoration: 'none'
          }}
        >
          {title}
        </a>
      </h1>

      {/* Search Trigger */}
      <div
        style={{
          marginLeft: 'auto',
          marginRight: 'var(--mantine-spacing-md)'
        }}
      >
        <SearchTrigger />
      </div>

      {/* Sign In Button */}
      <Button
        component="a"
        href="/login"
        variant="subtle"
        size="sm"
      >
        Sign In
      </Button>
    </div>
  );
}

export default Header;
