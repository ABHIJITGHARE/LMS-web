import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getCourseById, createCourse, updateCourse,
  createLesson, updateLesson, deleteLesson,
  createQuiz, deleteQuiz
} from '../../services/api';
import Message from '../../components/Message';
import Loader from '../../components/Loader';

const EMPTY_COURSE = { title:'', description:'', thumbnail:'', category:'Programming', level:'Beginner', duration:'', tags:'' };
const EMPTY_LESSON = { title:'', content:'', videoUrl:'', duration:10, order:1, isPreview:false };

const AdminCourseEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';

  const [course, setCourse]   = useState(EMPTY_COURSE);
  const [lessons, setLessons] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving]   = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');
  const [tab, setTab]         = useState('details');
  const [courseId, setCourseId] = useState(isNew ? null : id);

  // New lesson form
  const [newLesson, setNewLesson] = useState(EMPTY_LESSON);
  const [addingLesson, setAddingLesson] = useState(false);

  // New quiz form
  const [showQuizForm, setShowQuizForm] = useState(false);
  const [quizTitle, setQuizTitle]       = useState('');
  const [quizPass, setQuizPass]         = useState(70);
  const [questions, setQuestions]       = useState([{ question:'', options:['','','',''], correctAnswer:0, explanation:'' }]);

  useEffect(() => {
    if (!isNew) {
      getCourseById(id).then(({ data }) => {
        setCourse({ title:data.title, description:data.description, thumbnail:data.thumbnail,
          category:data.category, level:data.level, duration:data.duration, tags:data.tags?.join(',') });
        setLessons(data.lessons || []);
        setQuizzes(data.quizzes || []);
      }).finally(() => setLoading(false));
    }
  }, [id]);

  const saveCourse = async (e) => {
    e.preventDefault(); setSaving(true); setError('');
    try {
      const payload = { ...course, tags: course.tags.split(',').map(t=>t.trim()).filter(Boolean) };
      if (isNew) {
        const { data } = await createCourse(payload);
        setCourseId(data._id);
        setSuccess('Course created! Now add lessons and quizzes.');
        setTab('lessons');
        navigate(`/admin/courses/${data._id}`, { replace: true });
      } else {
        await updateCourse(id, payload);
        setSuccess('Course updated!');
      }
    } catch (err) { setError(err.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  const addLesson = async () => {
    if (!courseId) return setError('Save course first');
    setAddingLesson(true);
    try {
      const { data } = await createLesson({ ...newLesson, course: courseId });
      setLessons(prev => [...prev, data]);
      setNewLesson(EMPTY_LESSON);
      setSuccess('Lesson added!');
    } catch (err) { setError(err.response?.data?.message || 'Failed'); }
    finally { setAddingLesson(false); }
  };

  const removeLesson = async (lessonId) => {
    if (!window.confirm('Delete this lesson?')) return;
    await deleteLesson(lessonId);
    setLessons(prev => prev.filter(l => l._id !== lessonId));
  };

  const addQuestion = () => setQuestions(prev => [...prev, { question:'', options:['','','',''], correctAnswer:0, explanation:'' }]);
  const updateQ = (i, field, val) => {
    const updated = [...questions];
    updated[i] = { ...updated[i], [field]: val };
    setQuestions(updated);
  };
  const updateOpt = (qi, oi, val) => {
    const updated = [...questions];
    updated[qi].options[oi] = val;
    setQuestions(updated);
  };

  const saveQuiz = async () => {
    if (!courseId) return setError('Save course first');
    try {
      const { data } = await createQuiz({ course: courseId, title: quizTitle, passingScore: quizPass, questions });
      setQuizzes(prev => [...prev, data]);
      setShowQuizForm(false);
      setQuizTitle(''); setQuestions([{ question:'', options:['','','',''], correctAnswer:0, explanation:'' }]);
      setSuccess('Quiz added!');
    } catch (err) { setError(err.response?.data?.message || 'Failed'); }
  };

  const removeQuiz = async (quizId) => {
    if (!window.confirm('Delete this quiz?')) return;
    await deleteQuiz(quizId);
    setQuizzes(prev => prev.filter(q => q._id !== quizId));
  };

  if (loading) return <Loader />;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>{isNew ? '➕ Create Course' : '✏️ Edit Course'}</h1>
        <button className="btn-outline btn-sm" onClick={() => navigate('/admin/courses')}>← Back</button>
      </div>

      {error   && <Message type="error">{error}</Message>}
      {success && <Message type="success">{success}</Message>}

      <div className="edit-tabs">
        {['details','lessons','quizzes'].map(t => (
          <button key={t} className={`etab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t === 'details' ? '📋 Details' : t === 'lessons' ? `📖 Lessons (${lessons.length})` : `🧪 Quizzes (${quizzes.length})`}
          </button>
        ))}
      </div>

      {/* DETAILS */}
      {tab === 'details' && (
        <form className="edit-form" onSubmit={saveCourse}>
          <div className="form-row">
            <div className="form-group"><label>Course Title</label>
              <input value={course.title} onChange={e => setCourse({...course,title:e.target.value})} required /></div>
            <div className="form-group"><label>Category</label>
              <select value={course.category} onChange={e => setCourse({...course,category:e.target.value})}>
                {['Programming','Frontend','Backend','Design','Data Science'].map(c=><option key={c}>{c}</option>)}
              </select></div>
          </div>
          <div className="form-group"><label>Description</label>
            <textarea value={course.description} onChange={e => setCourse({...course,description:e.target.value})} rows={4} required /></div>
          <div className="form-row">
            <div className="form-group"><label>Level</label>
              <select value={course.level} onChange={e => setCourse({...course,level:e.target.value})}>
                {['Beginner','Intermediate','Advanced'].map(l=><option key={l}>{l}</option>)}
              </select></div>
            <div className="form-group"><label>Duration (e.g. "8 hours")</label>
              <input value={course.duration} onChange={e => setCourse({...course,duration:e.target.value})} /></div>
          </div>
          <div className="form-group"><label>Thumbnail URL</label>
            <input value={course.thumbnail} onChange={e => setCourse({...course,thumbnail:e.target.value})} placeholder="https://..." /></div>
          <div className="form-group"><label>Tags (comma-separated)</label>
            <input value={course.tags} onChange={e => setCourse({...course,tags:e.target.value})} placeholder="javascript, web, beginner" /></div>
          <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving...' : isNew ? 'Create Course →' : 'Update Course'}</button>
        </form>
      )}

      {/* LESSONS */}
      {tab === 'lessons' && (
        <div className="edit-section">
          <h2>Course Lessons</h2>
          <div className="lesson-edit-list">
            {lessons.map((l, i) => (
              <div key={l._id} className="lesson-edit-item">
                <span className="le-num">{i + 1}</span>
                <span className="le-title">{l.title}</span>
                <span className="le-dur">{l.duration} min</span>
                {l.isPreview && <span className="preview-pill">Preview</span>}
                <button className="btn-sm btn-danger-sm" onClick={() => removeLesson(l._id)}>🗑</button>
              </div>
            ))}
          </div>
          <div className="add-lesson-form">
            <h3>Add New Lesson</h3>
            <div className="form-row">
              <div className="form-group"><label>Title</label>
                <input value={newLesson.title} onChange={e => setNewLesson({...newLesson,title:e.target.value})} /></div>
              <div className="form-group"><label>Duration (min)</label>
                <input type="number" value={newLesson.duration} onChange={e => setNewLesson({...newLesson,duration:+e.target.value})} /></div>
            </div>
            <div className="form-group"><label>Video URL (YouTube embed)</label>
              <input value={newLesson.videoUrl} onChange={e => setNewLesson({...newLesson,videoUrl:e.target.value})} placeholder="https://www.youtube.com/embed/..." /></div>
            <div className="form-group"><label>Content / Notes</label>
              <textarea value={newLesson.content} onChange={e => setNewLesson({...newLesson,content:e.target.value})} rows={3} /></div>
            <div className="form-check">
              <input type="checkbox" id="prev" checked={newLesson.isPreview} onChange={e => setNewLesson({...newLesson,isPreview:e.target.checked})} />
              <label htmlFor="prev">Free preview lesson</label>
            </div>
            <button className="btn-primary" onClick={addLesson} disabled={addingLesson || !newLesson.title}>
              {addingLesson ? 'Adding...' : '+ Add Lesson'}
            </button>
          </div>
        </div>
      )}

      {/* QUIZZES */}
      {tab === 'quizzes' && (
        <div className="edit-section">
          <h2>Course Quizzes</h2>
          {quizzes.map(q => (
            <div key={q._id} className="quiz-edit-item">
              <span>🧪 {q.title}</span>
              <span>{q.questions?.length} questions</span>
              <button className="btn-sm btn-danger-sm" onClick={() => removeQuiz(q._id)}>🗑 Delete</button>
            </div>
          ))}
          {!showQuizForm ? (
            <button className="btn-primary" onClick={() => setShowQuizForm(true)}>+ Add Quiz</button>
          ) : (
            <div className="add-quiz-form">
              <div className="form-row">
                <div className="form-group"><label>Quiz Title</label>
                  <input value={quizTitle} onChange={e => setQuizTitle(e.target.value)} /></div>
                <div className="form-group"><label>Passing Score (%)</label>
                  <input type="number" value={quizPass} onChange={e => setQuizPass(+e.target.value)} min="0" max="100" /></div>
              </div>
              {questions.map((q, qi) => (
                <div key={qi} className="question-form">
                  <div className="form-group"><label>Question {qi + 1}</label>
                    <input value={q.question} onChange={e => updateQ(qi,'question',e.target.value)} /></div>
                  <div className="options-grid">
                    {q.options.map((opt, oi) => (
                      <div key={oi} className="opt-row">
                        <input type="radio" name={`correct-${qi}`} checked={q.correctAnswer===oi} onChange={() => updateQ(qi,'correctAnswer',oi)} />
                        <input value={opt} onChange={e => updateOpt(qi,oi,e.target.value)} placeholder={`Option ${String.fromCharCode(65+oi)}`} />
                      </div>
                    ))}
                  </div>
                  <div className="form-group"><label>Explanation (optional)</label>
                    <input value={q.explanation} onChange={e => updateQ(qi,'explanation',e.target.value)} /></div>
                </div>
              ))}
              <div className="quiz-form-actions">
                <button className="btn-outline btn-sm" onClick={addQuestion}>+ Add Question</button>
                <button className="btn-primary" onClick={saveQuiz} disabled={!quizTitle}>Save Quiz</button>
                <button className="btn-outline btn-sm" onClick={() => setShowQuizForm(false)}>Cancel</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminCourseEdit;
