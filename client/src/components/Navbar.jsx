import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Smart Grocery List & Inventory Manager</p>
        <h1 className="topbar-title">Hello, {user?.name || 'User'}</h1>
      </div>
      <div className="topbar-actions">
        <Link to="/dashboard" className="ghost-link">
          Dashboard
        </Link>
        <button type="button" className="button button-secondary" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;