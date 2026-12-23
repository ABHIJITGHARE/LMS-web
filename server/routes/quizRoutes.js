const express = require('express');
const router = express.Router();
const { createQuiz, getQuizzesByCourse, getQuizById, submitQuiz, updateQuiz, deleteQuiz } = require('../controllers/quizController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, admin, createQuiz);
router.get('/course/:courseId', protect, getQuizzesByCourse);
router.get('/:id', protect, getQuizById);
router.post('/:id/submit', protect, submitQuiz);
router.put('/:id', protect, admin, updateQuiz);
router.delete('/:id', protect, admin, deleteQuiz);

module.exports = router;
