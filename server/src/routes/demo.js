'use strict';

const express = require('express');
const router  = express.Router();
const { demoAnalyze } = require('../controllers/demoController');

/**
 * POST /api/demo/analyze
 *
 * ⚠️  HACKATHON DEMO ONLY
 * Runs all three analysis engines against a canned high-risk scenario.
 */
router.post('/analyze', demoAnalyze);

module.exports = router;
