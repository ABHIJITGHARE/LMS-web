const User = require('../models/User');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Certificate = require('../models/Certificate');

// GET /api/admin/stats
const getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalCourses = await Course.countDocuments({});
    const totalEnrollments = await Enrollment.countDocuments({});
    const totalCertificates = await Certificate.countDocuments({});
    const completedEnrollments = await Enrollment.countDocuments({ isCompleted: true });

    const recentEnrollments = await Enrollment.find({})
      .populate('student', 'name email')
      .populate('course', 'title')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalStudents,
      totalCourses,
      totalEnrollments,
      totalCertificates,
      completedEnrollments,
      completionRate: totalEnrollments > 0
        ? Math.round((completedEnrollments / totalEnrollments) * 100) : 0,
      recentEnrollments,
    });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/admin/students
const getAllStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    const studentsWithData = await Promise.all(students.map(async (s) => {
      const enrollments = await Enrollment.countDocuments({ student: s._id });
      const completed = await Enrollment.countDocuments({ student: s._id, isCompleted: true });
      return { ...s.toObject(), enrollments, completed };
    }));
    res.json(studentsWithData);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getDashboardStats, getAllStudents };
