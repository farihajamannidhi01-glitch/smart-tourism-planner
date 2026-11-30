import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@tourguide.com');
  const [password, setPassword] = useState('admin123');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTimeout(() => {
      const res = login(email, password);
      if (res.success) { navigate('/'); }
      else { setError(res.error); }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="auth-page">
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 80% at 50% -20%, rgba(99,102,241,0.12), transparent)' }} />
      <div className="auth-card" style={{ position: 'relative' }}>
        <div className="auth-logo">🗺️</div>
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-sub">Sign in to TourGuide Management System</p>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--r)', padding: '0.75rem 1rem', marginBottom: '1.5rem', color: '#F87171', fontSize: '0.85rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }} />
              <input className="form-control" type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} style={{ paddingLeft: 38 }} required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }} />
              <input className="form-control" type={showPass ? 'text' : 'password'} placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} style={{ paddingLeft: 38, paddingRight: 38 }} required />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-3)', cursor: 'pointer' }}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', fontSize: '0.82rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-2)', cursor: 'pointer' }}>
              <input type="checkbox" className="checkbox" defaultChecked /> Remember me
            </label>
            <a href="#" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Forgot password?</a>
          </div>
          <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-3)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>Sign Up</Link>
        </p>

        <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border)', paddingTop: '1.25rem' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', textAlign: 'center', marginBottom: '0.75rem' }}>Demo Credentials</p>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            {[
              { role: 'Super Admin', email: 'admin@tourguide.com', pass: 'admin123' },
              { role: 'Manager', email: 'manager@tourguide.com', pass: 'manager123' },
              { role: 'Tour Guide', email: 'guide@tourguide.com', pass: 'guide123' },
            ].map(d => (
              <button key={d.email} type="button" onClick={() => { setEmail(d.email); setPassword(d.pass); }}
                style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0.75rem', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r)', cursor: 'pointer', transition: 'var(--t)', width: '100%', textAlign: 'left' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600 }}>{d.role}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{d.email}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
