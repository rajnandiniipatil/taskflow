import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const initial = user?.name?.trim()?.charAt(0)?.toUpperCase() || 'U';

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate('/login');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="announcement-bar">
        TaskFlow Workspace — Calm, thoughtful organization for every day
      </div>

      <div className="navbar-wrap">
        <div className="navbar-inner">
          <div className="navbar-left">
            <Link to="/dashboard" className="navbar-brand" onClick={closeMenu}>
              <span className="navbar-brand-text">TaskFlow</span>
              <span className="navbar-brand-rule" aria-hidden="true" />
            </Link>

            <nav className="navbar-links" aria-label="Primary">
              <NavLink
                to="/dashboard"
                className={({ isActive }) => `top-nav-link ${isActive ? 'active' : ''}`}
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/tasks"
                className={({ isActive }) => `top-nav-link ${isActive ? 'active' : ''}`}
              >
                My Tasks
              </NavLink>
            </nav>
          </div>

          <div className="navbar-right">
            <div className="user-profile-pill">
              <span className="user-avatar" aria-hidden="true">{initial}</span>
              <div className="user-profile-meta">
                <span className="user-greeting">Hello, {user?.name}</span>
                <span className="user-email">{user?.email}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-outline btn-sm logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-drawer">
            <nav className="mobile-drawer-nav" aria-label="Mobile Navigation">
              <NavLink
                to="/dashboard"
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/tasks"
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                My Tasks
              </NavLink>
            </nav>

            <div className="mobile-drawer-footer">
              <div className="user-profile-pill">
                <span className="user-avatar" aria-hidden="true">{initial}</span>
                <div className="user-profile-meta">
                  <span className="user-greeting">{user?.name}</span>
                  <span className="user-email">{user?.email}</span>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm btn-block"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
