const Lesson = require('../models/Lesson');
const Course = require('../models/Course');

// POST /api/lessons
const createLesson = async (req, res) => {
  try {
    const lesson = await Lesson.create(req.body);
    await Course.findByIdAndUpdate(req.body.course, { $push: { lessons: lesson._id } });
    res.status(201).json(lesson);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/lessons/course/:courseId
const getLessonsByCourse = async (req, res) => {
  try {
    const lessons = await Lesson.find({ course: req.params.courseId }).sort('order');
    res.json(lessons);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/lessons/:id
const getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
    res.json(lesson);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// PUT /api/lessons/:id
const updateLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
    Object.assign(lesson, req.body);
    const updated = await lesson.save();
    res.json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// DELETE /api/lessons/:id
const deleteLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
    await Course.findByIdAndUpdate(lesson.course, { $pull: { lessons: lesson._id } });
    await lesson.deleteOne();
    res.json({ message: 'Lesson deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { createLesson, getLessonsByCourse, getLessonById, updateLesson, deleteLesson };
