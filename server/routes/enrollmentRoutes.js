const express = require('express');
const router = express.Router();
const { enrollCourse, getMyEnrollments, getEnrollment, completeLesson, getAllEnrollments } = require('../controllers/enrollmentController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, enrollCourse);
router.get('/my', protect, getMyEnrollments);
router.get('/all', protect, admin, getAllEnrollments);
router.get('/:courseId', protect, getEnrollment);
router.put('/:courseId/complete-lesson', protect, completeLesson);

module.exports = router;
