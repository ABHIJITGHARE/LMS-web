import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCourses } from '../services/api';
import CourseCard from '../components/CourseCard';
import Loader from '../components/Loader';

const STATS = [
  { icon: '📚', value: '50+', label: 'Courses' },
  { icon: '🎓', value: '1,200+', label: 'Students' },
  { icon: '🏆', label: 'Certificates', value: '900+' },
  { icon: '⭐', label: 'Avg. Rating', value: '4.8' },
];

const HomePage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourses().then(({ data }) => setCourses(data.slice(0, 3))).finally(() => setLoading(false));
  }, []);

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">🚀 Learn. Build. Grow.</div>
          <h1 className="hero-title">Master Modern Tech<br /><span>with Expert Courses</span></h1>
          <p className="hero-sub">Learn JavaScript, React, Node.js and more with hands-on projects, quizzes, and earn certificates to showcase your skills.</p>
          <div className="hero-cta">
            <Link to="/courses" className="btn-primary">Browse Courses</Link>
            <Link to="/register" className="btn-outline">Start for Free →</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card-float card-1">
            <span>🟡</span> JavaScript Fundamentals
            <div className="mini-progress"><div style={{ width: '75%' }}></div></div>
          </div>
          <div className="hero-card-float card-2">
            <span>⚛️</span> React for Beginners
            <div className="mini-progress"><div style={{ width: '40%' }}></div></div>
          </div>
          <div className="hero-card-float card-3">🏆 Certificate Earned!</div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        {STATS.map(s => (
          <div key={s.label} className="stat-item">
            <span className="stat-icon">{s.icon}</span>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* Featured Courses */}
      <section className="featured-section">
        <div className="section-header">
          <h2>Featured Courses</h2>
          <Link to="/courses" className="see-all">See all →</Link>
        </div>
        {loading ? <Loader /> : (
          <div className="courses-grid">
            {courses.map(c => <CourseCard key={c._id} course={c} />)}
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="how-section">
        <h2>How It Works</h2>
        <div className="how-grid">
          {[
            { step: '01', icon: '🔍', title: 'Find a Course', desc: 'Browse our library of expert-crafted courses across multiple categories.' },
            { step: '02', icon: '📖', title: 'Learn at Your Pace', desc: 'Watch lessons, read content and take notes anytime, anywhere.' },
            { step: '03', icon: '🧪', title: 'Take Quizzes', desc: 'Test your knowledge with quizzes after each course module.' },
            { step: '04', icon: '🏆', title: 'Earn Certificates', desc: 'Complete the course and get a verifiable certificate of achievement.' },
          ].map(h => (
            <div key={h.step} className="how-card">
              <div className="how-step">{h.step}</div>
              <div className="how-icon">{h.icon}</div>
              <h3>{h.title}</h3>
              <p>{h.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
