import { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { getQuizById, submitQuiz as submitQuizAPI } from '../services/api';
import Loader from '../components/Loader';
import Message from '../components/Message';

const QuizPage = () => {
  const { quizId } = useParams();
  const [searchParams] = useSearchParams();
  const courseId = searchParams.get('courseId');
  const navigate = useNavigate();

  const [quiz, setQuiz]         = useState(null);
  const [answers, setAnswers]   = useState([]);
  const [result, setResult]     = useState(null);
  const [loading, setLoading]   = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]       = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [current, setCurrent]   = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    getQuizById(quizId)
      .then(({ data }) => {
        setQuiz(data);
        setAnswers(new Array(data.questions.length).fill(null));
        setTimeLeft((data.timeLimit || 15) * 60);
      })
      .catch(() => setError('Quiz not found'))
      .finally(() => setLoading(false));
  }, [quizId]);

  useEffect(() => {
    if (!quiz || result) return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); handleSubmit(true); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [quiz, result]);

  const handleAnswer = (qIdx, optIdx) => {
    const updated = [...answers];
    updated[qIdx] = optIdx;
    setAnswers(updated);
  };

  const handleSubmit = async (forced = false) => {
    clearInterval(timerRef.current);
    if (!forced && answers.some(a => a === null)) {
      if (!window.confirm('You have unanswered questions. Submit anyway?')) return;
    }
    try {
      setSubmitting(true);
      const { data } = await submitQuizAPI(quizId, { answers, courseId });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Submission failed');
    } finally { setSubmitting(false); }
  };

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  if (loading) return <Loader />;
  if (error)   return <Message type="error">{error}</Message>;
  if (!quiz)   return null;

  // Results Screen
  if (result) {
    return (
      <div className="quiz-page">
        <div className="quiz-result">
          <div className={`result-circle ${result.passed ? 'pass' : 'fail'}`}>
            <span className="result-score">{result.score}%</span>
            <span className="result-label">{result.passed ? 'PASSED' : 'FAILED'}</span>
          </div>
          <h2>{result.passed ? '🎉 Congratulations!' : '😔 Better luck next time'}</h2>
          <p className="result-sub">
            You got <strong>{result.totalCorrect}</strong> out of <strong>{result.total}</strong> questions correct.
            Passing score was <strong>{result.passingScore}%</strong>.
          </p>

          <div className="result-breakdown">
            <h3>Question Breakdown</h3>
            {result.results.map((r, i) => (
              <div key={i} className={`result-item ${r.isCorrect ? 'correct' : 'incorrect'}`}>
                <span className="ri-icon">{r.isCorrect ? '✓' : '✗'}</span>
                <div>
                  <p className="ri-q">Q{i + 1}: {r.question}</p>
                  {!r.isCorrect && r.explanation && (
                    <p className="ri-exp">💡 {r.explanation}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="result-actions">
            {result.passed && (
              <button className="btn-primary" onClick={() => navigate('/certificates')}>
                🏆 Get Certificate
              </button>
            )}
            <button className="btn-outline" onClick={() => navigate(`/learn/${courseId}`)}>
              Back to Course
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = quiz.questions[current];
  const answered = answers.filter(a => a !== null).length;

  return (
    <div className="quiz-page">
      <div className="quiz-header">
        <div>
          <h2>{quiz.title}</h2>
          <p className="quiz-sub">{quiz.questions.length} questions · {quiz.passingScore}% to pass</p>
        </div>
        <div className={`quiz-timer ${timeLeft < 60 ? 'urgent' : ''}`}>
          ⏱ {formatTime(timeLeft)}
        </div>
      </div>

      {/* Progress dots */}
      <div className="quiz-dots">
        {quiz.questions.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === current ? 'active' : ''} ${answers[i] !== null ? 'answered' : ''}`}
            onClick={() => setCurrent(i)}
          >{i + 1}</button>
        ))}
      </div>

      <div className="quiz-card">
        <div className="q-counter">Question {current + 1} of {quiz.questions.length}</div>
        <h3 className="q-text">{q.question}</h3>
        <div className="options-list">
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={`option-btn ${answers[current] === i ? 'selected' : ''}`}
              onClick={() => handleAnswer(current, i)}
            >
              <span className="opt-label">{String.fromCharCode(65 + i)}</span>
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="quiz-footer">
        <button className="btn-outline" onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0}>← Prev</button>
        <span className="answered-count">{answered}/{quiz.questions.length} answered</span>
        {current < quiz.questions.length - 1 ? (
          <button className="btn-outline" onClick={() => setCurrent(c => c + 1)}>Next →</button>
        ) : (
          <button className="btn-primary" onClick={() => handleSubmit()} disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Quiz ✓'}
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizPage;
