'use strict';

require('dotenv').config({
  path: require('path').join(__dirname, '../../.env')
});

const fs = require('fs');
const path = require('path');
const { pool } = require('./pool');

async function init() {
  const schemaPath = path.join(__dirname, '../../schema.sql');

  console.log('[DB] Schema path:', schemaPath);

  if (!fs.existsSync(schemaPath)) {
    console.error('[DB] ❌ schema.sql not found');
    process.exit(1);
  }

  const sql = fs.readFileSync(schemaPath, 'utf8');

  console.log('[DB] Schema loaded:', sql.length, 'characters');
  console.log('[DB] Connecting to PostgreSQL...');

  let client;

  try {
    client = await pool.connect();

    console.log('[DB] ✅ PostgreSQL connection established');

    await client.query('BEGIN');

    console.log('[DB] Applying schema...');

    await client.query(sql);

    await client.query('COMMIT');

    console.log('[DB] ✅ Schema applied successfully');
    console.log('[DB] ✅ Transaction committed');

  } catch (err) {

    console.error('\n========================================');
    console.error('[DB] ❌ DATABASE INITIALIZATION FAILED');
    console.error('========================================');

    console.error('Name     :', err.name);
    console.error('Message  :', err.message);
    console.error('Code     :', err.code);
    console.error('Detail   :', err.detail);
    console.error('Hint     :', err.hint);
    console.error('Position :', err.position);
    console.error('Where    :', err.where);
    console.error('Routine  :', err.routine);

    if (err.cause) {
      console.error('Cause    :', err.cause);
    }

    console.error('\nStack:');
    console.error(err.stack);

    console.error('========================================\n');

    if (client) {
      try {
        await client.query('ROLLBACK');
      } catch (rollbackError) {
        console.error('[DB] Rollback failed:', rollbackError.message);
      }
    }

    process.exit(1);

  } finally {

    if (client) {
      client.release();
    }

    await pool.end();
  }
}

init();