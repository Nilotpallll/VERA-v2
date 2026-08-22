'use strict';
/**
 * server.js
 *
 * HTTP server bootstrap.
 * Starts Express and handles graceful shutdown.
 */

require('dotenv').config();
const app = require('./app');

const PORT = parseInt(process.env.PORT, 10) || 5000;

const server = app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════╗
║         VERA API — Backend Server            ║
╠══════════════════════════════════════════════╣
║  Port    : ${String(PORT).padEnd(34)}║
║  Env     : ${(process.env.NODE_ENV || 'development').padEnd(34)}║
║  Health  : http://localhost:${PORT}/api/health${' '.repeat(Math.max(0, 15 - String(PORT).length))}║
╚══════════════════════════════════════════════╝
  `);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`[Server] Port ${PORT} is already in use by an existing instance.`);
  } else {
    console.error('[Server] Fatal server error:', err);
  }
});

// ── Graceful shutdown ─────────────────────────────────────────────────────────
function shutdown(signal) {
  console.log(`\n[Server] Received ${signal}. Shutting down …`);
  server.close(() => {
    console.log('[Server] HTTP server closed.');
    process.exit(0);
  });
  // Force exit after 5 s if connections are stuck
  setTimeout(() => process.exit(1), 5000);
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT',  () => shutdown('SIGINT'));

process.on('unhandledRejection', (reason) => {
  console.error('[Server] Unhandled rejection:', reason);
});
