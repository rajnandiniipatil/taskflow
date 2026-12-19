import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <header className="topbar">
        <button className="menu-btn" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
          ☰
        </button>
        <span className="brand" style={{ margin: 0 }}>TaskFlow</span>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}