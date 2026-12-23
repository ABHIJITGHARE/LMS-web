import { useState, useEffect } from 'react';
import { getCourses } from '../services/api';
import CourseCard from '../components/CourseCard';
import Loader from '../components/Loader';
import Message from '../components/Message';

const CATEGORIES = ['All', 'Programming', 'Frontend', 'Backend', 'Design', 'Data Science'];
const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const CoursesPage = () => {
  const [courses, setCourses]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [keyword, setKeyword]   = useState('');
  const [search, setSearch]     = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel]       = useState('All');

  useEffect(() => {
    fetchCourses();
  }, [keyword, category]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const cat = category === 'All' ? '' : category;
      const { data } = await getCourses(keyword, cat);
      setCourses(data);
    } catch { setError('Failed to load courses'); }
    finally { setLoading(false); }
  };

  const filtered = level === 'All' ? courses : courses.filter(c => c.level === level);

  return (
    <div className="courses-page">
      <div className="courses-header">
        <h1>All Courses</h1>
        <p>Expand your skills with our expert-curated courses</p>
        <form onSubmit={e => { e.preventDefault(); setKeyword(search); }} className="search-bar">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..." />
          <button type="submit">🔍 Search</button>
        </form>
      </div>

      <div className="filter-row">
        <div className="filter-group">
          <span>Category:</span>
          {CATEGORIES.map(c => (
            <button key={c} className={`filter-chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
        <div className="filter-group">
          <span>Level:</span>
          {LEVELS.map(l => (
            <button key={l} className={`filter-chip ${level === l ? 'active' : ''}`} onClick={() => setLevel(l)}>{l}</button>
          ))}
        </div>
      </div>

      {loading ? <Loader /> : error ? <Message type="error">{error}</Message> : filtered.length === 0 ? (
        <Message type="info">No courses found. Try a different search.</Message>
      ) : (
        <>
          <p className="results-count">{filtered.length} course{filtered.length !== 1 ? 's' : ''} found</p>
          <div className="courses-grid">
            {filtered.map(c => <CourseCard key={c._id} course={c} />)}
          </div>
        </>
      )}
    </div>
  );
};

export default CoursesPage;
