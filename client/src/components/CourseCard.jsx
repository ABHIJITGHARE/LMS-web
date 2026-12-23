import { Link } from 'react-router-dom';

const LEVEL_COLOR = { Beginner: 'green', Intermediate: 'amber', Advanced: 'red' };

const CourseCard = ({ course, enrolled = false, progress = 0 }) => (
  <div className="course-card">
    <div className="course-thumb">
      {course.thumbnail
        ? <img src={course.thumbnail} alt={course.title} />
        : <div className="thumb-placeholder">📚</div>
      }
      <span className={`level-badge level-${LEVEL_COLOR[course.level] || 'green'}`}>{course.level}</span>
    </div>
    <div className="course-body">
      <span className="course-cat">{course.category}</span>
      <h3 className="course-title">{course.title}</h3>
      <p className="course-desc">{course.description?.slice(0, 90)}...</p>
      <div className="course-meta">
        <span>📖 {course.lessons?.length || 0} lessons</span>
        <span>🧪 {course.quizzes?.length || 0} quizzes</span>
        {course.duration && <span>⏱ {course.duration}</span>}
      </div>
      {enrolled && (
        <div className="course-progress">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="progress-label">{progress}% complete</span>
        </div>
      )}
      <Link
        to={enrolled ? `/learn/${course._id}` : `/courses/${course._id}`}
        className={`btn-card ${enrolled ? 'btn-continue' : 'btn-view'}`}
      >
        {enrolled ? '▶ Continue Learning' : 'View Course →'}
      </Link>
    </div>
  </div>
);

export default CourseCard;
