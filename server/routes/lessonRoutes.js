const express = require('express');
const router = express.Router();
const { createLesson, getLessonsByCourse, getLessonById, updateLesson, deleteLesson } = require('../controllers/lessonController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, admin, createLesson);
router.get('/course/:courseId', protect, getLessonsByCourse);
router.get('/:id', protect, getLessonById);
router.put('/:id', protect, admin, updateLesson);
router.delete('/:id', protect, admin, deleteLesson);

module.exports = router;
