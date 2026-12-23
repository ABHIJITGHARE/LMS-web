import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Message from '../components/Message';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [name, setName]       = useState(user?.name || '');
  const [email, setEmail]     = useState(user?.email || '');
  const [bio, setBio]         = useState(user?.bio || '');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password && password !== confirm) return setError('Passwords do not match');
    setError(''); setSuccess('');
    setLoading(true);
    try {
      await updateUser({ name, email, bio, ...(password && { password }) });
      setSuccess('Profile updated successfully!');
      setPassword(''); setConfirm('');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="profile-page">
      <div className="profile-wrap">
        <div className="profile-avatar-section">
          <div className="profile-avatar-large">{user?.name?.[0]?.toUpperCase()}</div>
          <h2>{user?.name}</h2>
          <span className={`role-badge role-${user?.role}`}>{user?.role}</span>
        </div>

        <div className="profile-form-card">
          <h3>Edit Profile</h3>
          {success && <Message type="success">{success}</Message>}
          {error   && <Message type="error">{error}</Message>}

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input value={name} onChange={e => setName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
            </div>
            <div className="form-group">
              <label>Bio</label>
              <textarea value={bio} onChange={e => setBio(e.target.value)} rows={3} placeholder="Tell us about yourself..." />
            </div>
            <div className="form-divider">Change Password</div>
            <div className="form-row">
              <div className="form-group">
                <label>New Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Leave blank to keep current" />
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Repeat new password" />
              </div>
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
