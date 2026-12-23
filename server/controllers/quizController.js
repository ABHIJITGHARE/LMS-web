const Quiz = require('../models/Quiz');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

// POST /api/quizzes
const createQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.create(req.body);
    await Course.findByIdAndUpdate(req.body.course, { $push: { quizzes: quiz._id } });
    res.status(201).json(quiz);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/quizzes/course/:courseId
const getQuizzesByCourse = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ course: req.params.courseId });
    res.json(quizzes);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/quizzes/:id
const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    // Hide correct answers for students
    const sanitized = {
      ...quiz.toObject(),
      questions: quiz.questions.map(q => ({
        _id: q._id,
        question: q.question,
        options: q.options,
      })),
    };
    res.json(sanitized);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// POST /api/quizzes/:id/submit
const submitQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    const { answers, courseId } = req.body;
    let correct = 0;
    const results = quiz.questions.map((q, i) => {
      const isCorrect = answers[i] === q.correctAnswer;
      if (isCorrect) correct++;
      return { question: q.question, isCorrect, correctAnswer: q.correctAnswer, explanation: q.explanation };
    });

    const score = Math.round((correct / quiz.questions.length) * 100);
    const passed = score >= quiz.passingScore;

    // Save attempt to enrollment
    const enrollment = await Enrollment.findOne({ student: req.user._id, course: courseId });
    if (enrollment) {
      enrollment.quizAttempts.push({ quiz: quiz._id, score, passed, answers });
      await enrollment.save();
    }

    res.json({ score, passed, passingScore: quiz.passingScore, results, totalCorrect: correct, total: quiz.questions.length });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// PUT /api/quizzes/:id
const updateQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    Object.assign(quiz, req.body);
    const updated = await quiz.save();
    res.json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// DELETE /api/quizzes/:id
const deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    await Course.findByIdAndUpdate(quiz.course, { $pull: { quizzes: quiz._id } });
    await quiz.deleteOne();
    res.json({ message: 'Quiz deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { createQuiz, getQuizzesByCourse, getQuizById, submitQuiz, updateQuiz, deleteQuiz };
