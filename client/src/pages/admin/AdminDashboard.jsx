import { useState, useEffect } from 'react';
import { getDashboardStats } from '../../services/api';
import { Link } from 'react-router-dom';
import Loader from '../../components/Loader';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats().then(({ data }) => setStats(data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const cards = [
    { icon: '👥', label: 'Total Students',    value: stats.totalStudents,    color: 'blue' },
    { icon: '📚', label: 'Total Courses',     value: stats.totalCourses,     color: 'green' },
    { icon: '📋', label: 'Enrollments',       value: stats.totalEnrollments, color: 'amber' },
    { icon: '🏆', label: 'Certificates',      value: stats.totalCertificates, color: 'purple' },
    { icon: '✅', label: 'Completions',       value: stats.completedEnrollments, color: 'teal' },
    { icon: '📊', label: 'Completion Rate',   value: `${stats.completionRate}%`, color: 'coral' },
  ];

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>⚙️ Admin Dashboard</h1>
        <div className="admin-quick-links">
          <Link to="/admin/courses" className="btn-primary btn-sm">Manage Courses</Link>
          <Link to="/admin/students" className="btn-outline btn-sm">View Students</Link>
        </div>
      </div>

      <div className="admin-stats-grid">
        {cards.map(c => (
          <div key={c.label} className={`admin-stat-card asc-${c.color}`}>
            <span className="asc-icon">{c.icon}</span>
            <span className="asc-value">{c.value}</span>
            <span className="asc-label">{c.label}</span>
          </div>
        ))}
      </div>

      <div className="admin-section">
        <h2>Recent Enrollments</h2>
        <table className="admin-table">
          <thead>
            <tr><th>Student</th><th>Course</th><th>Date</th></tr>
          </thead>
          <tbody>
            {stats.recentEnrollments.map(e => (
              <tr key={e._id}>
                <td>
                  <div className="student-cell">
                    <div className="mini-avatar">{e.student?.name?.[0]}</div>
                    <div>
                      <div>{e.student?.name}</div>
                      <small>{e.student?.email}</small>
                    </div>
                  </div>
                </td>
                <td>{e.course?.title}</td>
                <td>{new Date(e.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
