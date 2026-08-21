'use strict';

const express  = require('express');
const router   = express.Router();
const upload   = require('../middleware/upload');
const ctrl     = require('../controllers/analysisController');

// POST /api/analyze/message
router.post('/message', ctrl.analyzeMessage);

// POST /api/analyze/platform
router.post('/platform', ctrl.analyzePlatform);

// POST /api/analyze/media   — multipart/form-data, field name: file
router.post('/media', upload.single('file'), ctrl.analyzeMedia);

module.exports = router;
