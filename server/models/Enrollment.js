const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  completedLessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
  progress: { type: Number, default: 0 }, // percentage 0-100
  isCompleted: { type: Boolean, default: false },
  completedAt: { type: Date },
  quizAttempts: [
    {
      quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz' },
      score: { type: Number },
      passed: { type: Boolean },
      attemptedAt: { type: Date, default: Date.now },
      answers: [Number],
    }
  ],
  certificateIssued: { type: Boolean, default: false },
}, { timestamps: true });

// Unique enrollment per student per course
enrollmentSchema.index({ student: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Enrollment', enrollmentSchema);
