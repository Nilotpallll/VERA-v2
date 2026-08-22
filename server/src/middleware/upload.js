'use strict';
/**
 * middleware/upload.js
 *
 * Multer v2 configuration for media uploads.
 * Files are kept in memory (no disk writes) so the deepfake service
 * receives them directly without needing to clean up temp files.
 *
 * Limits:
 *   - 100 MB per upload (adjust for your demo environment)
 *   - Accepted MIME types: mp4, mov, avi, wav, mp3, jpg, png, webp
 */

const multer   = require('multer');
const { AppError } = require('../utils/errors');

const ALLOWED_MIMETYPES = new Set([
  'video/mp4',
  'video/quicktime',   // .mov
  'video/x-msvideo',  // .avi
  'audio/wav',
  'audio/x-wav',
  'audio/mpeg',        // .mp3
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const MAX_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB

// Multer v2: use named exports
const storage = multer.memoryStorage();

function fileFilter(_req, file, cb) {
  if (ALLOWED_MIMETYPES.has(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new AppError(
        `Unsupported file type: ${file.mimetype}. ` +
        'Accepted types: mp4, mov, avi, wav, mp3, jpg, png, webp.',
        400
      )
    );
  }
}

// Multer v2: instantiate via multer({ storage, ... }) — same call signature
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_SIZE_BYTES },
});

module.exports = upload;
