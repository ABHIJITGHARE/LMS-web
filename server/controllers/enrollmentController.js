const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const Certificate = require('../models/Certificate');

// POST /api/enrollments  - Enroll in course
const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const existing = await Enrollment.findOne({ student: req.user._id, course: courseId });
    if (existing) return res.status(400).json({ message: 'Already enrolled in this course' });

    const enrollment = await Enrollment.create({ student: req.user._id, course: courseId });
    await Course.findByIdAndUpdate(courseId, { $inc: { enrolledCount: 1 } });
    res.status(201).json(enrollment);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/enrollments/my  - Get my enrollments
const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id })
      .populate('course', 'title description thumbnail category level lessons quizzes');
    res.json(enrollments);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/enrollments/:courseId  - Get enrollment for a specific course
const getEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({ student: req.user._id, course: req.params.courseId })
      .populate('completedLessons');
    if (!enrollment) return res.status(404).json({ message: 'Not enrolled in this course' });
    res.json(enrollment);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// PUT /api/enrollments/:courseId/complete-lesson  - Mark lesson complete
const completeLesson = async (req, res) => {
  try {
    const { lessonId } = req.body;
    const enrollment = await Enrollment.findOne({ student: req.user._id, course: req.params.courseId });
    if (!enrollment) return res.status(404).json({ message: 'Not enrolled' });

    if (!enrollment.completedLessons.includes(lessonId)) {
      enrollment.completedLessons.push(lessonId);
    }

    // Calculate progress
    const course = await Course.findById(req.params.courseId).populate('lessons');
    const totalLessons = course.lessons.length;
    enrollment.progress = totalLessons > 0
      ? Math.round((enrollment.completedLessons.length / totalLessons) * 100)
      : 0;

    // Mark course complete if 100%
    if (enrollment.progress === 100) {
      enrollment.isCompleted = true;
      enrollment.completedAt = new Date();
    }

    await enrollment.save();
    res.json(enrollment);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/enrollments/all  (admin)
const getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({})
      .populate('student', 'name email')
      .populate('course', 'title');
    res.json(enrollments);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { enrollCourse, getMyEnrollments, getEnrollment, completeLesson, getAllEnrollments };
