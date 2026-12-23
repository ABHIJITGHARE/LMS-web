const Course = require('../models/Course');
const Lesson = require('../models/Lesson');
const Enrollment = require('../models/Enrollment');

// GET /api/courses
const getCourses = async (req, res) => {
  try {
    const keyword = req.query.keyword
      ? { title: { $regex: req.query.keyword, $options: 'i' } } : {};
    const category = req.query.category ? { category: req.query.category } : {};
    const courses = await Course.find({ ...keyword, ...category, isPublished: true })
      .populate('lessons', 'title duration')
      .populate('quizzes', 'title');
    res.json(courses);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/courses/all  (admin - all including unpublished)
const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find({})
      .populate('lessons', 'title')
      .populate('quizzes', 'title');
    res.json(courses);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/courses/:id
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('lessons')
      .populate('quizzes');
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// POST /api/courses
const createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// PUT /api/courses/:id
const updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    Object.assign(course, req.body);
    const updated = await course.save();
    res.json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// DELETE /api/courses/:id
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    await Lesson.deleteMany({ course: course._id });
    await course.deleteOne();
    res.json({ message: 'Course deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getCourses, getAllCourses, getCourseById, createCourse, updateCourse, deleteCourse };
