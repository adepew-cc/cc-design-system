import { Outlet } from 'react-router-dom';
import { Navigation } from '../components/Navigation';
import { TopBar } from '../components/TopBar';

export function MainLayout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <TopBar />
      
      <div style={{ display: 'flex', flex: 1 }}>
        <aside 
          style={{ 
            width: 260, 
            borderRight: '1px solid #dee2e6',
            backgroundColor: 'white',
            flexShrink: 0,
            position: 'sticky',
            top: 64,
            height: 'calc(100vh - 64px)',
            overflowY: 'auto'
          }}
        >
          <Navigation />
        </aside>
        
        <main style={{ flex: 1, backgroundColor: '#f8f9fa', minHeight: 'calc(100vh - 64px)' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
