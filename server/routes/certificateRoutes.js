const express = require('express');
const router = express.Router();
const { generateCertificate, getMyCertificates, verifyCertificate, getAllCertificates } = require('../controllers/certificateController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/generate', protect, generateCertificate);
router.get('/my', protect, getMyCertificates);
router.get('/verify/:certId', verifyCertificate);
router.get('/all', protect, admin, getAllCertificates);

module.exports = router;
