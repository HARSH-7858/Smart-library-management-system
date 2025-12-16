import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  return (
    <nav style={{
      background: 'rgba(30, 41, 59, 0.95)',
      backdropFilter: 'blur(10px)',
      color: '#fff',
      padding: '1rem 0',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        padding: '0 1rem',
        gap: '2rem'
      }}>
        <Link to="/" className="gradient-text" style={{
          fontSize: '1.5rem',
          fontWeight: 800,
          textDecoration: 'none'
        }}>
          📚 SmartLib
        </Link>
        
        {user && (
          <>
            <div style={{ display: 'flex', gap: '1.5rem', flex: 1 }}>
              <NavLink to="/">Dashboard</NavLink>
              <NavLink to="/books">Books</NavLink>
              {user.role === 'admin' && (
                <>
                  <NavLink to="/admin">Admin</NavLink>
                  <NavLink to="/activity">Activity</NavLink>
                </>
              )}
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                padding: '0.5rem 1rem',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                fontSize: '0.9rem'
              }}>
                👤 {user.name}
                {user.role === 'admin' && (
                  <span style={{
                    marginLeft: '0.5rem',
                    padding: '0.15rem 0.5rem',
                    background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
                    borderRadius: '8px',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}>ADMIN</span>
                )}
              </div>
              <button
                onClick={() => { logout(); navigate('/login'); }}
                style={{
                  background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                  color: '#fff'
                }}
              >
                Logout
              </button>
            </div>
          </>
        )}
        
        {!user && (
          <Link to="/login" style={{
            marginLeft: 'auto',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff',
            padding: '0.5rem 1.5rem',
            borderRadius: '12px',
            fontWeight: 600,
            textDecoration: 'none'
          }}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

function NavLink({ to, children }) {
  return (
    <Link to={to} style={{ color: '#fff', textDecoration: 'none', fontWeight: 500, padding: '0.5rem 1rem', borderRadius: '8px', transition: 'all 0.3s ease' }}>
      {children}
    </Link>
  );
}
