'use strict';
/**
 * middleware/errorHandler.js
 *
 * Centralised Express error handler.
 * Must be registered LAST in app.js (after all routes).
 *
 * - AppErrors  → use their .status and expose .message
 * - Everything else → 500, generic message (no stack traces in response)
 */

const { AppError } = require('../utils/errors');

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, _next) {
  // Log full error internally
  console.error(`[ERROR] ${req.method} ${req.path}:`, err.message);
  if (process.env.NODE_ENV !== 'production') {
    console.error(err.stack);
  }

  if (err.isAppError) {
    return res.status(err.status).json({
      success: false,
      error:   { message: err.message },
    });
  }

  // Unexpected / unhandled errors — never expose internals
  return res.status(500).json({
    success: false,
    error:   { message: 'An unexpected error occurred. Please try again.' },
  });
}

module.exports = errorHandler;
