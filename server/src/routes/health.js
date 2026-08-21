'use strict';

const express = require('express');
const router  = express.Router();
const db      = require('../db/pool');

/**
 * GET /api/health
 *
 * Returns service status and database connectivity.
 */
router.get('/', async (_req, res) => {
  let dbStatus = 'connected';
  let httpStatus = 200;

  try {
    await db.ping();
  } catch {
    dbStatus   = 'unavailable';
    httpStatus = 503;
  }

  return res.status(httpStatus).json({
    status:   httpStatus === 200 ? 'ok' : 'degraded',
    service:  'VERA API',
    database: dbStatus,
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
