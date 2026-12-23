import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById, enrollCourse, getEnrollment } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import Message from '../components/Message';

const CourseDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse]       = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading]     = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError]         = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getCourseById(id);
        setCourse(data);
        if (user) {
          try {
            const { data: enr } = await getEnrollment(id);
            setEnrollment(enr);
          } catch {}
        }
      } catch { setError('Course not found'); }
      finally { setLoading(false); }
    };
    load();
  }, [id, user]);

  const handleEnroll = async () => {
    if (!user) return navigate('/login');
    try {
      setEnrolling(true);
      await enrollCourse(id);
      navigate(`/learn/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Enrollment failed');
    } finally { setEnrolling(false); }
  };

  if (loading) return <Loader />;
  if (error)   return <Message type="error">{error}</Message>;
  if (!course) return null;

  const isEnrolled = !!enrollment;

  return (
    <div className="course-detail-page">
      {/* Hero Banner */}
      <div className="course-hero">
        <div className="course-hero-content">
          <span className="cat-badge">{course.category}</span>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <div className="course-meta-row">
            <span className={`level-pill level-${course.level?.toLowerCase()}`}>{course.level}</span>
            <span>📖 {course.lessons?.length} lessons</span>
            <span>🧪 {course.quizzes?.length} quizzes</span>
            {course.duration && <span>⏱ {course.duration}</span>}
            <span>👥 {course.enrolledCount} enrolled</span>
          </div>
        </div>
        <div className="course-hero-card">
          {course.thumbnail && <img src={course.thumbnail} alt={course.title} />}
          <div className="enroll-card">
            {isEnrolled ? (
              <>
                <div className="enrolled-badge">✅ You are enrolled</div>
                <div className="progress-wrap" style={{ margin: '12px 0' }}>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${enrollment.progress}%` }}></div>
                  </div>
                  <span className="progress-label">{enrollment.progress}% complete</span>
                </div>
                <button className="btn-primary btn-block" onClick={() => navigate(`/learn/${id}`)}>
                  ▶ Continue Learning
                </button>
              </>
            ) : (
              <>
                <div className="free-tag">🆓 Free Course</div>
                <ul className="course-includes">
                  <li>✅ {course.lessons?.length} video lessons</li>
                  <li>✅ {course.quizzes?.length} quizzes</li>
                  <li>✅ Progress tracking</li>
                  <li>✅ Certificate on completion</li>
                </ul>
                <button className="btn-primary btn-block" onClick={handleEnroll} disabled={enrolling}>
                  {enrolling ? 'Enrolling...' : 'Enroll for Free'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="detail-tabs">
        {['overview', 'curriculum', 'quizzes'].map(tab => (
          <button key={tab} className={`dtab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="detail-body">
        {activeTab === 'overview' && (
          <div className="tab-content">
            <h2>About this Course</h2>
            <p>{course.description}</p>
            {course.tags?.length > 0 && (
              <div className="tags-row">
                {course.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            )}
          </div>
        )}

        {activeTab === 'curriculum' && (
          <div className="tab-content">
            <h2>Course Curriculum</h2>
            <div className="lesson-list">
              {course.lessons?.map((l, i) => (
                <div key={l._id} className="lesson-item">
                  <span className="lesson-num">{i + 1}</span>
                  <span className="lesson-title">{l.title}</span>
                  <span className="lesson-dur">{l.duration} min</span>
                  {l.isPreview && <span className="preview-pill">Preview</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'quizzes' && (
          <div className="tab-content">
            <h2>Quizzes</h2>
            {course.quizzes?.map(q => (
              <div key={q._id} className="quiz-item-card">
                <span>🧪</span>
                <span>{q.title}</span>
                {!isEnrolled && <span className="lock-icon">🔒 Enroll to access</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseDetailPage;
