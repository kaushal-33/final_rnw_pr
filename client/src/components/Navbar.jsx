import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/dashboard" className="navbar-brand">
          <span className="navbar-brand-icon">⚡</span>
          <span>Clean Slate</span>
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
          <Link to="/dashboard" className="navbar-link" onClick={() => setMenuOpen(false)}>
            Dashboard
          </Link>

          {user?.role === 'admin' && (
            <Link to="/admin" className="navbar-link" onClick={() => setMenuOpen(false)}>
              Admin Panel
            </Link>
          )}

          <div className="navbar-user">
            <span className="navbar-user-name">{user?.name}</span>
            <span className="badge badge-accent">{user?.role}</span>
            <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: hsla(225, 25%, 8%, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border);
          height: 72px;
          display: flex;
          align-items: center;
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .navbar-brand:hover {
          color: var(--text-primary);
        }

        .navbar-brand-icon {
          width: 36px;
          height: 36px;
          background: var(--accent-gradient);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
        }

        .navbar-menu {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .navbar-link {
          padding: 8px 16px;
          border-radius: var(--radius-sm);
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: all var(--transition);
        }

        .navbar-link:hover {
          color: var(--text-primary);
          background: var(--bg-card);
        }

        .navbar-user {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-left: 12px;
          padding-left: 16px;
          border-left: 1px solid var(--border);
        }

        .navbar-user-name {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .navbar-toggle {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }

        .navbar-toggle span {
          display: block;
          width: 22px;
          height: 2px;
          background: var(--text-secondary);
          border-radius: 2px;
          transition: all var(--transition);
        }

        @media (max-width: 768px) {
          .navbar-toggle {
            display: flex;
          }

          .navbar-menu {
            position: fixed;
            top: 72px;
            left: 0;
            right: 0;
            background: var(--bg-secondary);
            border-bottom: 1px solid var(--border);
            flex-direction: column;
            padding: 16px 24px;
            gap: 12px;
            transform: translateY(-100%);
            opacity: 0;
            pointer-events: none;
            transition: all var(--transition-slow);
          }

          .navbar-menu.open {
            transform: translateY(0);
            opacity: 1;
            pointer-events: all;
          }

          .navbar-user {
            margin-left: 0;
            padding-left: 0;
            border-left: none;
            padding-top: 12px;
            border-top: 1px solid var(--border);
          }
        }
      `}</style>
    </nav>
  );
}
