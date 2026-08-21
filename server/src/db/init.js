'use strict';
/**
 * db/init.js
 * Run this once to apply schema.sql to the configured PostgreSQL database.
 *
 * Usage:  node src/db/init.js
 */

require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const fs   = require('fs');
const path = require('path');
const { pool } = require('./pool');

async function init() {
  const schemaPath = path.join(__dirname, '../../schema.sql');
  const sql = fs.readFileSync(schemaPath, 'utf8');

  console.log('[DB] Applying schema …');
  const client = await pool.connect();
  try {
    await client.query(sql);
    console.log('[DB] Schema applied successfully.');
  } finally {
    client.release();
    await pool.end();
  }
}

init().catch((err) => {
  console.error('[DB] Init failed:', err.message);
  process.exit(1);
});
