import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';

export default function Login() {
  const [email, setEmail] = useState('admin@smartlib.local');
  const [password, setPassword] = useState('Admin@123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const location = useLocation();

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      const to = location.state?.from?.pathname || '/';
      navigate(to, { replace: true });
    } catch (e) {
      setError(e.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: 450, margin: '4rem auto', padding: '0 1rem' }}>
      <div className="card glass" style={{ padding: '3rem 2.5rem', textAlign: 'center' }}>
        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>📚</div>
        <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome Back</h1>
        <p style={{ color: 'var(--gray)', marginBottom: '2rem' }}>Sign in to access your library</p>
        
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: '1.25rem', textAlign: 'left' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--dark)' }}>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="admin@smartlib.local" required />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--dark)' }}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
          </div>
          
          {error && (
            <div style={{ padding: '0.75rem', background: '#fee2e2', border: '1px solid #ef4444', borderRadius: '12px', color: '#dc2626', fontSize: '0.9rem' }}>
              ⚠️ {error}
            </div>
          )}
          
          <button type="submit" disabled={loading} style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', padding: '0.875rem', fontSize: '1.05rem', marginTop: '0.5rem' }}>
            {loading ? <span className="loading"></span> : 'Sign In'}
          </button>
        </form>
        
        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(99, 102, 241, 0.05)', borderRadius: '12px', fontSize: '0.875rem', color: 'var(--gray)' }}>
          💡 <strong>Demo Credentials:</strong><br />
          admin@smartlib.local / Admin@123
        </div>
      </div>
    </div>
  );
}
