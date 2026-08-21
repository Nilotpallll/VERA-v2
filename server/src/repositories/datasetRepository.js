'use strict';

const { query } = require('../db/pool');

async function createDataset({
    name,
    source,
    category,
    description,
    version = null
}) {
    const result = await query(
        `
    INSERT INTO datasets
      (name, source, category, description, version, status)
    VALUES
      ($1, $2, $3, $4, $5, 'ready')
    ON CONFLICT (name)
    DO UPDATE SET
      source = EXCLUDED.source,
      category = EXCLUDED.category,
      description = EXCLUDED.description,
      version = EXCLUDED.version
    RETURNING *;
    `,
        [name, source, category, description, version]
    );

    return result.rows[0];
}

async function getDatasets() {
    const result = await query(
        `
    SELECT
      id,
      name,
      source,
      category,
      description,
      version,
      sample_count,
      status,
      created_at
    FROM datasets
    ORDER BY created_at DESC;
    `
    );

    return result.rows;
}

async function getDatasetById(id) {
    const result = await query(
        `
    SELECT *
    FROM datasets
    WHERE id = $1;
    `,
        [id]
    );

    return result.rows[0] || null;
}

async function addSample({
    datasetId,
    sampleType,
    content,
    label,
    labelNumeric,
    manipulationType = null,
    filePath = null,
    metadata = {}
}) {
    const result = await query(
        `
    INSERT INTO dataset_samples
      (
        dataset_id,
        sample_type,
        content,
        label,
        label_numeric,
        manipulation_type,
        file_path,
        metadata
      )
    VALUES
      ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *;
    `,
        [
            datasetId,
            sampleType,
            content,
            label,
            labelNumeric,
            manipulationType,
            filePath,
            metadata
        ]
    );

    return result.rows[0];
}

async function updateSampleCount(datasetId) {
    const result = await query(
        `
    UPDATE datasets
    SET sample_count = (
      SELECT COUNT(*)
      FROM dataset_samples
      WHERE dataset_id = $1
    )
    WHERE id = $1
    RETURNING sample_count;
    `,
        [datasetId]
    );

    return result.rows[0]?.sample_count || 0;
}

async function getDatasetStats(id) {
    const result = await query(
        `
    SELECT
      COUNT(*) AS total_samples,
      COUNT(*) FILTER (WHERE label = 'spam') AS spam_samples,
      COUNT(*) FILTER (WHERE label = 'ham') AS ham_samples,
      COUNT(*) FILTER (WHERE label = 'phishing') AS phishing_samples,
      COUNT(*) FILTER (WHERE label = 'FAKE') AS fake_samples,
      COUNT(*) FILTER (WHERE label = 'REAL') AS real_samples
    FROM dataset_samples
    WHERE dataset_id = $1;
    `,
        [id]
    );

    return result.rows[0];
}

module.exports = {
    createDataset,
    getDatasets,
    getDatasetById,
    addSample,
    updateSampleCount,
    getDatasetStats
};