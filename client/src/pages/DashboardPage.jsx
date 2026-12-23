import { useState, useEffect } from 'react';
import { getMyEnrollments } from '../services/api';
import { useAuth } from '../context/AuthContext';
import CourseCard from '../components/CourseCard';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [filter, setFilter]           = useState('all');

  useEffect(() => {
    getMyEnrollments()
      .then(({ data }) => setEnrollments(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = enrollments.filter(e => {
    if (filter === 'completed') return e.isCompleted;
    if (filter === 'inprogress') return !e.isCompleted && e.progress > 0;
    if (filter === 'notstarted') return e.progress === 0;
    return true;
  });

  const totalProgress = enrollments.length > 0
    ? Math.round(enrollments.reduce((acc, e) => acc + e.progress, 0) / enrollments.length)
    : 0;
  const completed = enrollments.filter(e => e.isCompleted).length;

  return (
    <div className="dashboard-page">
      {/* Welcome Banner */}
      <div className="dashboard-welcome">
        <div>
          <h1>Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p>Keep up the great work. You're making excellent progress.</p>
        </div>
        <Link to="/courses" className="btn-primary">+ Enroll in New Course</Link>
      </div>

      {/* Stats Cards */}
      <div className="dash-stats">
        <div className="dash-stat">
          <span className="ds-icon">📚</span>
          <span className="ds-value">{enrollments.length}</span>
          <span className="ds-label">Enrolled Courses</span>
        </div>
        <div className="dash-stat">
          <span className="ds-icon">✅</span>
          <span className="ds-value">{completed}</span>
          <span className="ds-label">Completed</span>
        </div>
        <div className="dash-stat">
          <span className="ds-icon">📊</span>
          <span className="ds-value">{totalProgress}%</span>
          <span className="ds-label">Avg. Progress</span>
        </div>
        <div className="dash-stat">
          <span className="ds-icon">🏆</span>
          <span className="ds-value">{completed}</span>
          <span className="ds-label">Certificates Earned</span>
        </div>
      </div>

      {/* Courses */}
      <div className="dash-section">
        <div className="dash-section-header">
          <h2>My Courses</h2>
          <div className="filter-tabs">
            {[['all','All'],['inprogress','In Progress'],['completed','Completed'],['notstarted','Not Started']].map(([k,l]) => (
              <button key={k} className={`ftab ${filter === k ? 'active' : ''}`} onClick={() => setFilter(k)}>{l}</button>
            ))}
          </div>
        </div>

        {loading ? <Loader /> : filtered.length === 0 ? (
          <div className="empty-dash">
            <p>No courses found.</p>
            <Link to="/courses" className="btn-primary">Browse Courses</Link>
          </div>
        ) : (
          <div className="courses-grid">
            {filtered.map(e => (
              <CourseCard
                key={e._id}
                course={e.course}
                enrolled={true}
                progress={e.progress}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
