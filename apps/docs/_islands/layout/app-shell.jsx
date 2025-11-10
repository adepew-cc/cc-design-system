import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { AppShell, ThemeProvider } from '@clearcompany/clearco-ui';
import '@clearcompany/clearco-ui/lib/main.css';
import { Header } from './header.jsx';
import { Navigation } from './navigation.jsx';
import { Footer } from './footer.jsx';
import { SearchModal } from '../search-modal.jsx';

export function LayoutAppShell({
  navigationData,
  currentPath,
  siteTitle,
  children
}) {
  const [mobileOpened, setMobileOpened] = useState(false);
  const [searchOpened, setSearchOpened] = useState(false);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpened(false);
  }, [currentPath]);

  // Listen for search open event
  useEffect(() => {
    const handleOpenSearch = () => {
      setSearchOpened(true);
    };

    document.addEventListener('open-search', handleOpenSearch);
    return () => document.removeEventListener('open-search', handleOpenSearch);
  }, []);

  return (
    <ThemeProvider>
      <AppShell
        header={{ height: 64 }}
        navbar={{
          width: 260,
          breakpoint: 'md',
          collapsed: { mobile: !mobileOpened }
        }}
        footer={{ height: 80 }}
        padding="xl"
      >
        <AppShell.Header>
          <Header
            title={siteTitle}
            mobileOpened={mobileOpened}
            onToggleMobile={() => setMobileOpened(!mobileOpened)}
          />
        </AppShell.Header>

        <AppShell.Navbar>
          <Navigation
            navigationData={navigationData}
            currentPath={currentPath}
          />
        </AppShell.Navbar>

        <AppShell.Main>
          {children}
        </AppShell.Main>

        <AppShell.Footer>
          <Footer />
        </AppShell.Footer>
      </AppShell>

      {/* Search Modal - Rendered outside AppShell */}
      <SearchModal
        isOpen={searchOpened}
        onClose={() => setSearchOpened(false)}
      />
    </ThemeProvider>
  );
}

// Hydration function for use with 11ty islands
export function hydrateAppShell(element, props) {
  const root = createRoot(element);

  // Get the existing content from the element to preserve it
  const existingContent = element.innerHTML;

  root.render(
    <LayoutAppShell {...props}>
      <div dangerouslySetInnerHTML={{ __html: existingContent }} />
    </LayoutAppShell>
  );
}

export default LayoutAppShell;
