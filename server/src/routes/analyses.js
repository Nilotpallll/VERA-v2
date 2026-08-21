'use strict';

const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/analysisController');

// GET /api/analyses?page=1&limit=20&type=MESSAGE&riskLevel=CRITICAL
router.get('/', ctrl.listAnalyses);

// GET /api/analyses/:id
router.get('/:id', ctrl.getAnalysis);

module.exports = router;
