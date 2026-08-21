'use strict';
/**
 * utils/errors.js
 *
 * Typed application errors so the centralised error handler can
 * return the right HTTP status code without leaking internals.
 */

class AppError extends Error {
  /**
   * @param {string} message  Human-readable message (safe to expose in API)
   * @param {number} [status] HTTP status code (default 500)
   */
  constructor(message, status = 500) {
    super(message);
    this.name    = 'AppError';
    this.status  = status;
    this.isAppError = true;
  }
}

module.exports = { AppError };
