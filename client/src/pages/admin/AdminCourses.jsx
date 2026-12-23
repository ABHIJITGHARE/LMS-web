import { useState, useEffect } from 'react';
import { getAllCourses, deleteCourse, updateCourse } from '../../services/api';
import { Link } from 'react-router-dom';
import Loader from '../../components/Loader';
import Message from '../../components/Message';

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const { data } = await getAllCourses();
      setCourses(data);
    } catch { setError('Failed to load courses'); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this course and all its lessons?')) return;
    try {
      await deleteCourse(id);
      setCourses(prev => prev.filter(c => c._id !== id));
    } catch { setError('Delete failed'); }
  };

  const togglePublish = async (course) => {
    try {
      const { data } = await updateCourse(course._id, { isPublished: !course.isPublished });
      setCourses(prev => prev.map(c => c._id === data._id ? data : c));
    } catch { setError('Update failed'); }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>📚 Manage Courses</h1>
        <Link to="/admin/courses/new" className="btn-primary">+ Create Course</Link>
      </div>
      {error   && <Message type="error">{error}</Message>}
      {loading ? <Loader /> : (
        <div className="admin-courses-grid">
          {courses.map(c => (
            <div key={c._id} className="admin-course-card">
              <div className="acc-thumb">
                {c.thumbnail ? <img src={c.thumbnail} alt={c.title} /> : <div className="thumb-ph">📚</div>}
                <span className={`pub-badge ${c.isPublished ? 'published' : 'draft'}`}>
                  {c.isPublished ? '● Published' : '○ Draft'}
                </span>
              </div>
              <div className="acc-body">
                <span className="course-cat">{c.category} · {c.level}</span>
                <h3>{c.title}</h3>
                <div className="acc-meta">
                  <span>📖 {c.lessons?.length} lessons</span>
                  <span>🧪 {c.quizzes?.length} quizzes</span>
                  <span>👥 {c.enrolledCount} enrolled</span>
                </div>
                <div className="acc-actions">
                  <Link to={`/admin/courses/${c._id}`} className="btn-sm">✏️ Edit</Link>
                  <button className="btn-sm btn-outline-sm" onClick={() => togglePublish(c)}>
                    {c.isPublished ? '📤 Unpublish' : '📢 Publish'}
                  </button>
                  <button className="btn-sm btn-danger-sm" onClick={() => handleDelete(c._id)}>🗑 Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminCourses;
