import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <div className={`backdrop ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">TaskFlow</div>
        <nav className="sidebar-nav">
          <NavLink to="/dashboard" className="nav-link" onClick={onClose}>Dashboard</NavLink>
          <NavLink to="/tasks" className="nav-link" onClick={onClose}>My Tasks</NavLink>
        </nav>
        <div className="sidebar-user">
          <p><strong>{user?.name}</strong>{user?.email}</p>
          <button className="btn btn-secondary btn-sm btn-block" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}