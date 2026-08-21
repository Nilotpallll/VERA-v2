'use strict';
/**
 * app.js
 *
 * Express application factory.
 * Keeps the app separate from the HTTP server so it is easy to test.
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');

const healthRoute = require('./routes/health');
const analyzeRoute = require('./routes/analyze');
const analysesRoute = require('./routes/analyses');
const demoRoute = require('./routes/demo');
const datasetsRoute = require('./routes/datasets');

const errorHandler = require('./middleware/errorHandler');

const app = express();

// ── CORS ─────────────────────────────────────────────────────────────────────
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, cb) => {
      // Allow requests with no origin (curl, Postman, etc.)
      if (!origin || allowedOrigins.includes(origin)) {
        return cb(null, true);
      }

      cb(new Error(`CORS: origin ${origin} not allowed`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept'],
  })
);

// ── Body parsers ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false, limit: '1mb' }));

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/health', healthRoute);
app.use('/api/analyze', analyzeRoute);
app.use('/api/analyses', analysesRoute);
app.use('/api/demo', demoRoute);
app.use('/api/datasets', datasetsRoute);

// 404 catch-all
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: {
      message: 'Route not found.',
    },
  });
});

// ── Centralised error handler (must be last) ──────────────────────────────────
app.use(errorHandler);

module.exports = app;