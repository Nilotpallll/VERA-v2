'use strict';

require('dotenv').config({
  path: require('path').join(__dirname, '../../.env')
});

const { Pool } = require('pg');

if (!process.env.DATABASE_URL) {
  console.error('[DB] ❌ DATABASE_URL is missing from .env');
  process.exit(1);
}

let dbUrl;

try {
  dbUrl = new URL(process.env.DATABASE_URL);
} catch (err) {
  console.error('[DB] ❌ DATABASE_URL is not a valid PostgreSQL URL');
  process.exit(1);
}

console.log('[DB] PostgreSQL host :', dbUrl.hostname);
console.log('[DB] PostgreSQL port :', dbUrl.port || '5432');
console.log('[DB] PostgreSQL user :', dbUrl.username);
console.log('[DB] SSL enabled     : true');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,

  ssl: {
    rejectUnauthorized: false
  },

  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
  max: 10
});

pool.on('error', (err) => {
  console.error('[DB] Unexpected pool error:', err.message);
});

async function query(text, params) {
  const client = await pool.connect();

  try {
    return await client.query(text, params);
  } finally {
    client.release();
  }
}

async function ping() {
  const result = await query('SELECT 1 AS ok');
  return result.rows[0].ok === 1;
}

module.exports = {
  pool,
  query,
  ping
};