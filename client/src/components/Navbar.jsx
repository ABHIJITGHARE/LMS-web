import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import logo from "../img/Screenshot 2026-06-23 182613.png";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
  <span className="brand-icon">
    <img
      src={logo}
      alt="Logo"
      style={{ width: "40px", height: "40px" }}
    />
  </span>
  Easy Developer
</Link>

      <div className={`nav-links ${open ? 'open' : ''}`}>
        <Link to="/courses" onClick={() => setOpen(false)}>Courses</Link>
        {user ? (
          <>
            <Link to="/dashboard" onClick={() => setOpen(false)}>My Learning</Link>
            <Link to="/certificates" onClick={() => setOpen(false)}>Certificates</Link>
            {user.role === 'admin' && (
              <Link to="/admin" onClick={() => setOpen(false)} className="nav-admin-link">Admin</Link>
            )}
            <Link to="/profile" className="nav-avatar" onClick={() => setOpen(false)}>
              <div className="avatar-circle">{user.name[0].toUpperCase()}</div>
            </Link>
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-login" onClick={() => setOpen(false)}>Sign In</Link>
            <Link to="/register" className="btn-primary-sm" onClick={() => setOpen(false)}>Get Started</Link>
          </>
        )}
      </div>
      <button className="hamburger" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
    </nav>
  );
};

export default Navbar;
