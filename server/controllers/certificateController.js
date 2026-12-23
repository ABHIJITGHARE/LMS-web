const Certificate = require('../models/Certificate');
const Enrollment = require('../models/Enrollment');

// POST /api/certificates/generate
const generateCertificate = async (req, res) => {
  try {
    const { courseId } = req.body;
    const enrollment = await Enrollment.findOne({ student: req.user._id, course: courseId });

    if (!enrollment) return res.status(404).json({ message: 'Not enrolled in this course' });
    if (!enrollment.isCompleted) return res.status(400).json({ message: 'Course not completed yet' });

    // Check if already issued
    const existing = await Certificate.findOne({ student: req.user._id, course: courseId });
    if (existing) return res.json(existing);

    const cert = await Certificate.create({
      student: req.user._id,
      course: courseId,
      enrollment: enrollment._id,
    });

    enrollment.certificateIssued = true;
    await enrollment.save();

    const populated = await cert.populate([
      { path: 'student', select: 'name email' },
      { path: 'course', select: 'title category level' },
    ]);

    res.status(201).json(populated);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/certificates/my
const getMyCertificates = async (req, res) => {
  try {
    const certs = await Certificate.find({ student: req.user._id })
      .populate('course', 'title category level thumbnail')
      .populate('student', 'name');
    res.json(certs);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/certificates/verify/:certId
const verifyCertificate = async (req, res) => {
  try {
    const cert = await Certificate.findOne({ certificateId: req.params.certId })
      .populate('student', 'name')
      .populate('course', 'title category level');
    if (!cert) return res.status(404).json({ message: 'Certificate not found or invalid' });
    res.json({ valid: true, certificate: cert });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/certificates/all (admin)
const getAllCertificates = async (req, res) => {
  try {
    const certs = await Certificate.find({})
      .populate('student', 'name email')
      .populate('course', 'title');
    res.json(certs);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { generateCertificate, getMyCertificates, verifyCertificate, getAllCertificates };
