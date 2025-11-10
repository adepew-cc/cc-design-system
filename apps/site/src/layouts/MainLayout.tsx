import { Outlet } from 'react-router-dom';
import { Navigation } from '../components/Navigation';
import { TopBar } from '../components/TopBar';
import './MainLayout.css';

export function MainLayout() {
  return (
    <div className="main-layout">
      <TopBar />

      <div className="main-layout__shell">
        <aside className="main-layout__sidebar">
          <Navigation />
        </aside>

        <main className="main-layout__main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
