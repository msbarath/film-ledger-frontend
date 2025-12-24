// Navigation bar component
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">FilmLedger</Link>
        <div className="nav-links">
          {!isAuthenticated && <Link to="/" className={isActive('/') ? 'nav-link active' : 'nav-link'}>Home</Link>}
          {isAuthenticated && (
            <>
              <Link to="/explore" className={isActive('/explore') ? 'nav-link active' : 'nav-link'}>Explore</Link>
              <Link to="/watchlist" className={isActive('/watchlist') ? 'nav-link active' : 'nav-link'}>Watchlist</Link>
            </>
          )}
          <Link to="/about" className={isActive('/about') ? 'nav-link active' : 'nav-link'}>About</Link>
          <Link to="/contact" className={isActive('/contact') ? 'nav-link active' : 'nav-link'}>Contact</Link>
          {isAuthenticated && (
            <Link to="/dashboard" className={isActive('/dashboard') ? 'nav-link active' : 'nav-link'}>Dashboard</Link>
          )}
        </div>
        <div className="nav-actions">
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Change theme">Change Theme</button>
          {isAuthenticated && <button onClick={handleLogout} className="logout-btn">Logout</button>}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
