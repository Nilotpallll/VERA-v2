'use strict';

require('dotenv').config({
    path: require('path').join(__dirname, '../../.env')
});

const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const { pool } = require('../db/pool');

const CSV_PATH = path.join(__dirname, '../../data/sms/spam.csv');

const DATASET = {
    name: 'SMS Spam Collection',
    source: 'Kaggle / UCI',
    category: 'message_fraud',
    description: 'SMS messages classified as ham or spam.',
    version: '1.0'
};

async function importSms() {
    console.log('');
    console.log('========================================');
    console.log(' VERA SMS DATASET IMPORT');
    console.log('========================================');
    console.log('');

    // ----------------------------------------------------------
    // 1. Check dataset file
    // ----------------------------------------------------------

    if (!fs.existsSync(CSV_PATH)) {
        throw new Error(
            `Dataset not found at:\n${CSV_PATH}\n\n` +
            'Make sure spam.csv is inside server/data/sms/'
        );
    }

    console.log(`[SMS] Reading: ${CSV_PATH}`);

    const csv = fs.readFileSync(CSV_PATH, 'utf8');

    // ----------------------------------------------------------
    // 2. Parse CSV
    // ----------------------------------------------------------

    const records = parse(csv, {
        skip_empty_lines: true,
        bom: true,
        relax_column_count: true
    });

    console.log(`[SMS] Rows detected: ${records.length}`);

    if (records.length < 2) {
        throw new Error('CSV appears to be empty or invalid.');
    }

    /*
      Expected format:
  
      v1,v2
      ham,"Go until jurong point..."
      spam,"WINNER!! You have been selected..."
    */

    const dataRows = records.slice(1);

    // ----------------------------------------------------------
    // 3. Validate rows
    // ----------------------------------------------------------

    const validRows = dataRows.filter((row) => {
        if (!row || row.length < 2) {
            return false;
        }

        const label = String(row[0]).trim().toLowerCase();
        const message = String(row[1]).trim();

        return (
            (label === 'ham' || label === 'spam') &&
            message.length > 0
        );
    });

    console.log(`[SMS] Valid rows: ${validRows.length}`);

    if (validRows.length === 0) {
        throw new Error(
            'No valid SMS records found. Check the CSV format.'
        );
    }

    // ----------------------------------------------------------
    // 4. Connect to PostgreSQL
    // ----------------------------------------------------------

    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        console.log('[SMS] Database transaction started.');

        // --------------------------------------------------------
        // 5. Create/update dataset
        // --------------------------------------------------------

        const datasetResult = await client.query(
            `
      INSERT INTO datasets
        (
          name,
          source,
          category,
          description,
          version,
          status
        )
      VALUES
        ($1, $2, $3, $4, $5, 'importing')

      ON CONFLICT (name)
      DO UPDATE SET
        source = EXCLUDED.source,
        category = EXCLUDED.category,
        description = EXCLUDED.description,
        version = EXCLUDED.version,
        status = 'importing'

      RETURNING id;
      `,
            [
                DATASET.name,
                DATASET.source,
                DATASET.category,
                DATASET.description,
                DATASET.version
            ]
        );

        const datasetId = datasetResult.rows[0].id;

        console.log(`[SMS] Dataset ID: ${datasetId}`);

        // --------------------------------------------------------
        // 6. Remove previous import
        // --------------------------------------------------------

        await client.query(
            `
      DELETE FROM dataset_samples
      WHERE dataset_id = $1;
      `,
            [datasetId]
        );

        console.log('[SMS] Previous samples cleared.');

        // --------------------------------------------------------
        // 7. Insert samples in batches
        // --------------------------------------------------------

        const BATCH_SIZE = 500;

        for (let i = 0; i < validRows.length; i += BATCH_SIZE) {
            const batch = validRows.slice(i, i + BATCH_SIZE);

            const values = [];
            const placeholders = [];

            batch.forEach((row, index) => {
                const label = String(row[0])
                    .trim()
                    .toLowerCase();

                const message = String(row[1]).trim();

                const offset = index * 6;

                placeholders.push(
                    `($${offset + 1},
            $${offset + 2},
            $${offset + 3},
            $${offset + 4},
            $${offset + 5},
            $${offset + 6})`
                );

                values.push(
                    datasetId,
                    'sms',
                    message,
                    label,
                    label === 'spam' ? 1 : 0,
                    JSON.stringify({
                        original_label: label,
                        source_format: 'v1/v2'
                    })
                );
            });

            await client.query(
                `
        INSERT INTO dataset_samples
          (
            dataset_id,
            sample_type,
            content,
            label,
            label_numeric,
            metadata
          )
        VALUES ${placeholders.join(', ')}
        `,
                values
            );

            const imported = Math.min(
                i + BATCH_SIZE,
                validRows.length
            );

            console.log(
                `[SMS] Imported ${imported}/${validRows.length}`
            );
        }

        // --------------------------------------------------------
        // 8. Update dataset statistics
        // --------------------------------------------------------

        await client.query(
            `
      UPDATE datasets
      SET
        sample_count = (
          SELECT COUNT(*)
          FROM dataset_samples
          WHERE dataset_id = $1
        ),
        status = 'ready'
      WHERE id = $1;
      `,
            [datasetId]
        );

        // --------------------------------------------------------
        // 9. Commit
        // --------------------------------------------------------

        await client.query('COMMIT');

        console.log('');
        console.log('========================================');
        console.log(' ✅ SMS DATASET IMPORT COMPLETE');
        console.log('========================================');
        console.log(`Dataset : ${DATASET.name}`);
        console.log(`Samples : ${validRows.length}`);
        console.log('Status  : ready');
        console.log('========================================');
        console.log('');

    } catch (error) {
        await client.query('ROLLBACK');

        console.error('');
        console.error('========================================');
        console.error(' ❌ SMS DATASET IMPORT FAILED');
        console.error('========================================');
        console.error('Message:', error.message);
        console.error('Code:', error.code);
        console.error('Detail:', error.detail);
        console.error('========================================');

        throw error;

    } finally {
        client.release();
        await pool.end();
    }
}

importSms().catch(() => {
    process.exit(1);
});