import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getCourseById, getEnrollment, completeLesson } from '../services/api';
import Loader from '../components/Loader';
import Message from '../components/Message';

const LearnPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse]         = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [loading, setLoading]       = useState(true);
  const [completing, setCompleting] = useState(false);
  const [error, setError]           = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [{ data: c }, { data: enr }] = await Promise.all([
          getCourseById(courseId),
          getEnrollment(courseId),
        ]);
        setCourse(c);
        setEnrollment(enr);
        // Set first incomplete lesson as active
        const first = c.lessons?.find(l =>
          !enr.completedLessons?.some(cl => (cl._id || cl) === l._id)
        ) || c.lessons?.[0];
        setActiveLesson(first);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load course');
      } finally { setLoading(false); }
    };
    load();
  }, [courseId]);

  const isCompleted = (lessonId) =>
    enrollment?.completedLessons?.some(cl => (cl._id || cl) === lessonId);

  const handleComplete = async () => {
    if (!activeLesson || isCompleted(activeLesson._id)) return;
    try {
      setCompleting(true);
      const { data: updated } = await completeLesson(courseId, activeLesson._id);
      setEnrollment(updated);
    } catch (err) { setError(err.response?.data?.message || 'Failed'); }
    finally { setCompleting(false); }
  };

  const goNext = () => {
    const idx = course.lessons.findIndex(l => l._id === activeLesson._id);
    if (idx < course.lessons.length - 1) setActiveLesson(course.lessons[idx + 1]);
  };

  const goPrev = () => {
    const idx = course.lessons.findIndex(l => l._id === activeLesson._id);
    if (idx > 0) setActiveLesson(course.lessons[idx - 1]);
  };

  if (loading) return <Loader />;
  if (error)   return <div className="learn-page"><Message type="error">{error}</Message></div>;

  const lessonIdx = course?.lessons?.findIndex(l => l._id === activeLesson?._id) ?? 0;
  const progress  = enrollment?.progress ?? 0;

  return (
    <div className="learn-page">
      {/* Sidebar */}
      <aside className="learn-sidebar">
        <div className="sidebar-header">
          <Link to={`/courses/${courseId}`} className="back-link">← Back</Link>
          <h3>{course?.title}</h3>
          <div className="sidebar-progress">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-label">{progress}% complete</span>
          </div>
        </div>

        <div className="lesson-nav">
          <p className="nav-section-title">Lessons</p>
          {course?.lessons?.map((l, i) => (
            <div
              key={l._id}
              className={`nav-lesson ${activeLesson?._id === l._id ? 'active' : ''} ${isCompleted(l._id) ? 'done' : ''}`}
              onClick={() => setActiveLesson(l)}
            >
              <span className="nav-num">
                {isCompleted(l._id) ? '✓' : i + 1}
              </span>
              <span className="nav-title">{l.title}</span>
              <span className="nav-dur">{l.duration}m</span>
            </div>
          ))}

          {course?.quizzes?.length > 0 && (
            <>
              <p className="nav-section-title" style={{ marginTop: '16px' }}>Quizzes</p>
              {course.quizzes.map(q => (
                <div key={q._id} className="nav-lesson nav-quiz"
                  onClick={() => navigate(`/quiz/${q._id}?courseId=${courseId}`)}>
                  <span className="nav-num">🧪</span>
                  <span className="nav-title">{q.title}</span>
                </div>
              ))}
            </>
          )}
        </div>

        {enrollment?.isCompleted && (
          <div className="cert-prompt">
            <p>🎉 Course completed!</p>
            <Link to="/certificates" className="btn-primary btn-sm">Get Certificate</Link>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="learn-main">
        {activeLesson ? (
          <>
            <div className="lesson-header">
              <span className="lesson-num-badge">Lesson {lessonIdx + 1}</span>
              <h1>{activeLesson.title}</h1>
              <span className="dur-badge">⏱ {activeLesson.duration} min</span>
            </div>

            {/* Video Player */}
            {activeLesson.videoUrl && (
              <div className="video-wrap">
                <iframe
                  src={activeLesson.videoUrl}
                  title={activeLesson.title}
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
            )}

            {/* Content */}
            {activeLesson.content && (
              <div className="lesson-content">
                <h2>Lesson Notes</h2>
                <p>{activeLesson.content}</p>
              </div>
            )}

            {/* Controls */}
            <div className="lesson-controls">
              <button className="btn-outline" onClick={goPrev} disabled={lessonIdx === 0}>← Previous</button>
              <button
                className={`btn-complete ${isCompleted(activeLesson._id) ? 'completed' : ''}`}
                onClick={handleComplete}
                disabled={completing || isCompleted(activeLesson._id)}
              >
                {isCompleted(activeLesson._id) ? '✓ Completed' : completing ? 'Marking...' : '✅ Mark as Complete'}
              </button>
              <button className="btn-outline" onClick={goNext} disabled={lessonIdx === (course?.lessons?.length || 1) - 1}>Next →</button>
            </div>
          </>
        ) : (
          <Message type="info">Select a lesson to begin.</Message>
        )}
      </div>
    </div>
  );
};

export default LearnPage;
