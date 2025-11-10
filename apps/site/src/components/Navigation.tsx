import { useMemo } from 'react';
import type { MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NavLink } from '@clearcompany/clearco-ui';
import type { NavigationItem } from '@cc/design-content-model';
import { useContentIndex } from '../hooks/useContent';

export function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { data, isLoading, error } = useContentIndex();

  const isActivePath = (path: string) => {
    if (!path) {
      return false;
    }
    // Exact match for root
    if (path === '/') {
      return location.pathname === '/';
    }
    // For other paths, match exactly or with trailing content after a slash
    // This prevents /brand-guidelines from matching when on /brand-guidelines-extended
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const hasActiveDescendant = (item: NavigationItem): boolean => {
    const directMatch = item.href ? isActivePath(item.href) : false;
    if (directMatch) {
      return true;
    }
    return item.children?.some(hasActiveDescendant) ?? false;
  };

  const handleNavigate = (path: string) => (event: MouseEvent<HTMLElement>) => {
    if (!path) return;
    event.preventDefault();
    navigate(path);
  };

  const handleComponentClick = (sectionId: string) => {
    navigate('/components');
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const dynamicNavigationItems = useMemo(
    () => (data?.navigation ?? []).filter((item) => item.href !== '/components'),
    [data?.navigation],
  );

  const renderNavigationItem = (item: NavigationItem): React.ReactNode => {
    const hasChildren = item.children && item.children.length > 0;
    const active = hasActiveDescendant(item);

    if (hasChildren) {
      return (
        <NavLink
          key={item.id}
          label={item.label}
          active={active}
          defaultOpened={active}
        >
          {item.children?.map((child) => renderNavigationItem(child))}
        </NavLink>
      );
    }

    return (
      <NavLink
        key={item.id}
        href={item.href}
        label={item.label}
        active={isActivePath(item.href)}
        onClick={handleNavigate(item.href)}
      />
    );
  };

  return (
    <nav
      style={{
        padding: 'var(--mantine-spacing-md)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--mantine-spacing-xs)',
      }}
    >
      <NavLink
        href="/"
        label="Overview"
        active={isActivePath('/')}
        onClick={handleNavigate('/')}
      />

      {isLoading && (
        <span
          style={{
            fontSize: 'var(--mantine-font-size-sm)',
            color: 'var(--mantine-color-dimmed)',
            padding: 'calc(var(--mantine-spacing-xs) / 2) var(--mantine-spacing-sm)',
          }}
        >
          Loading navigation…
        </span>
      )}

      {!isLoading && !error && dynamicNavigationItems.map((item) => renderNavigationItem(item))}

      {error && (
        <span
          style={{
            fontSize: 'var(--mantine-font-size-sm)',
            color: 'var(--mantine-color-red-6)',
            padding: 'calc(var(--mantine-spacing-xs) / 2) var(--mantine-spacing-sm)',
          }}
        >
          Unable to load content navigation
        </span>
      )}

      <NavLink
        label="Components"
        active={isActivePath('/components')}
        defaultOpened={isActivePath('/components')}
        onClick={handleNavigate('/components')}
      >
        <NavLink
          component="button"
          label="Buttons & Actions"
          onClick={() => handleComponentClick('buttons')}
          active={location.hash === '#buttons'}
        />
        <NavLink
          component="button"
          label="Form Inputs"
          onClick={() => handleComponentClick('inputs')}
          active={location.hash === '#inputs'}
        />
        <NavLink
          component="button"
          label="Selection Controls"
          onClick={() => handleComponentClick('selections')}
          active={location.hash === '#selections'}
        />
        <NavLink
          component="button"
          label="Feedback & Status"
          onClick={() => handleComponentClick('feedback')}
          active={location.hash === '#feedback'}
        />
        <NavLink
          component="button"
          label="Overlays & Dialogs"
          onClick={() => handleComponentClick('overlays')}
          active={location.hash === '#overlays'}
        />
        <NavLink
          component="button"
          label="Navigation"
          onClick={() => handleComponentClick('navigation')}
          active={location.hash === '#navigation'}
        />
        <NavLink
          component="button"
          label="Layout & Containers"
          onClick={() => handleComponentClick('layout')}
          active={location.hash === '#layout'}
        />
        <NavLink
          component="button"
          label="Data Display"
          onClick={() => handleComponentClick('data-display')}
          active={location.hash === '#data-display'}
        />
        <NavLink
          component="button"
          label="File Upload"
          onClick={() => handleComponentClick('upload')}
          active={location.hash === '#upload'}
        />
      </NavLink>
    </nav>
  );
}
