import { useLocation, useNavigate } from 'react-router-dom';
import { NavLink } from '@clearcompany/clearco-ui';

export function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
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

  return (
    <nav style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
      <NavLink
        href="/"
        label="Overview"
        active={isActive('/')}
        onClick={(e) => {
          e.preventDefault();
          navigate('/');
        }}
      />
      
      <NavLink
        href="/get-started/introduction"
        label="Get Started"
        active={isActive('/get-started')}
        onClick={(e) => {
          e.preventDefault();
          navigate('/get-started/introduction');
        }}
      />
      
      <NavLink
        href="/guidelines"
        label="Guidelines"
        active={isActive('/guidelines')}
        onClick={(e) => {
          e.preventDefault();
          navigate('/guidelines');
        }}
      />
      
      <NavLink
        label="Components"
        active={isActive('/components')}
        defaultOpened={isActive('/components')}
        onClick={() => navigate('/components')}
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
      
      <NavLink
        href="/resources"
        label="Resources"
        active={isActive('/resources')}
        onClick={(e) => {
          e.preventDefault();
          navigate('/resources');
        }}
      />
    </nav>
  );
}
