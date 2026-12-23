import { useState, useEffect } from 'react';
import { getAllStudents } from '../../services/api';
import Loader from '../../components/Loader';
import Message from '../../components/Message';

const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [error, setError]       = useState('');

  useEffect(() => {
    getAllStudents().then(({ data }) => setStudents(data))
      .catch(() => setError('Failed to load students'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>👥 Students</h1>
        <input className="search-input" value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search students..." />
      </div>
      {error && <Message type="error">{error}</Message>}
      {loading ? <Loader /> : (
        <table className="admin-table">
          <thead>
            <tr><th>Student</th><th>Email</th><th>Enrolled</th><th>Completed</th><th>Joined</th></tr>
          </thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s._id}>
                <td>
                  <div className="student-cell">
                    <div className="mini-avatar">{s.name[0]}</div>
                    <span>{s.name}</span>
                  </div>
                </td>
                <td>{s.email}</td>
                <td><span className="count-badge">{s.enrollments}</span></td>
                <td><span className="count-badge green">{s.completed}</span></td>
                <td>{new Date(s.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminStudents;
