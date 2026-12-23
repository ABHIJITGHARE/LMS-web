import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Message from '../components/Message';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const u = await login(email, password);
      navigate(u.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  const fillDemo = (role) => {
    if (role === 'admin') { setEmail('admin@lms.com'); setPassword('admin123'); }
    else { setEmail('ravi@lms.com'); setPassword('ravi123'); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">🎓 LearnMERN</div>
        <h1>Welcome back</h1>
        <p className="auth-sub">Sign in to continue learning</p>
        {error && <Message type="error">{error}</Message>}
        <div className="demo-btns">
          <button className="demo-btn" onClick={() => fillDemo('student')}>🧑 Student Demo</button>
          <button className="demo-btn" onClick={() => fillDemo('admin')}>⚙️ Admin Demo</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" />
          </div>
          <button type="submit" className="btn-primary btn-block" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="auth-switch">Don't have an account? <Link to="/register">Create one free</Link></p>
      </div>
    </div>
  );
};

export default LoginPage;
