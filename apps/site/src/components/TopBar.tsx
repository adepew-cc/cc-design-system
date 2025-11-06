import { Link } from 'react-router-dom';

export function TopBar() {
  return (
    <header
      style={{
        borderBottom: '1px solid #dee2e6',
        backgroundColor: 'white',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        width: '100%',
      }}
    >
      <div style={{ 
        height: 64, 
        padding: '0 2rem', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        width: '100%'
      }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span style={{ fontWeight: 600, fontSize: '1.125rem' }}>ClearCompany</span>
          <span style={{ color: '#868e96' }}>/</span>
          <span style={{ color: '#868e96' }}>Design System</span>
        </Link>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <a 
            href="https://www.figma.com" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#868e96', fontSize: '0.875rem', textDecoration: 'none' }}
          >
            Figma
          </a>
          <a 
            href="http://localhost:6006" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#868e96', fontSize: '0.875rem', textDecoration: 'none' }}
          >
            Storybook
          </a>
        </div>
      </div>
    </header>
  );
}

