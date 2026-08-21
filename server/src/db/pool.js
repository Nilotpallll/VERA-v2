'use strict';

require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Keep connections alive during demo
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
  max: 10,
});

// Verify connection on startup
pool.on('error', (err) => {
  console.error('[DB] Unexpected pool error:', err.message);
});

/**
 * Execute a parameterised query.
 * @param {string} text  SQL statement
 * @param {any[]}  params Bound parameters
 */
async function query(text, params) {
  const client = await pool.connect();
  try {
    const result = await client.query(text, params);
    return result;
  } finally {
    client.release();
  }
}

/**
 * Quick ping used by the health endpoint.
 */
async function ping() {
  const result = await query('SELECT 1 AS ok');
  return result.rows[0].ok === 1;
}

module.exports = { pool, query, ping };
