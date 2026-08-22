'use strict';
/**
 * repositories/analysisRepository.js
 *
 * All raw SQL for analyses + risk_findings.
 * Controllers/services must NOT write SQL — they call these functions.
 */

const db = require('../db/pool');

// ─── CREATE ───────────────────────────────────────────────────────────────────

/**
 * Insert a new analysis row and its associated findings in a single transaction.
 *
 * @param {object} analysis   – columns for the analyses table
 * @param {object[]} findings – array of finding objects
 * @returns {string} The newly created analysis UUID
 */
async function createAnalysis(analysis, findings = []) {
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');

    const insertAnalysis = `
      INSERT INTO analyses
        (analysis_type, input_text, input_url, file_name,
         deepfake_score, communication_score, platform_score,
         overall_score, risk_level, status, analysis_provider)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      RETURNING id
    `;
    const vals = [
      analysis.analysis_type,
      analysis.input_text      || null,
      analysis.input_url       || null,
      analysis.file_name       || null,
      analysis.deepfake_score  ?? 0,
      analysis.communication_score ?? 0,
      analysis.platform_score  ?? 0,
      analysis.overall_score,
      analysis.risk_level,
      analysis.status          || 'COMPLETED',
      analysis.analysis_provider || 'MVP_RULE_ENGINE',
    ];

    const { rows } = await client.query(insertAnalysis, vals);
    const analysisId = rows[0].id;

    if (findings.length > 0) {
      const insertFinding = `
        INSERT INTO risk_findings
          (analysis_id, category, severity, title, description, reason_code, score_contribution)
        VALUES ($1,$2,$3,$4,$5,$6,$7)
      `;
      for (const f of findings) {
        await client.query(insertFinding, [
          analysisId,
          f.category,
          f.severity,
          f.title,
          f.description,
          f.reasonCode || null,
          f.scoreContribution ?? 0,
        ]);
      }
    }

    await client.query('COMMIT');
    return analysisId;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

// ─── READ ─────────────────────────────────────────────────────────────────────

/**
 * Fetch paginated analyses with optional filters.
 *
 * @param {object} opts  – { page, limit, type, riskLevel }
 */
async function listAnalyses({ page = 1, limit = 20, type, riskLevel } = {}) {
  const offset = (page - 1) * limit;
  const conditions = [];
  const params = [];

  if (type) {
    params.push(type.toUpperCase());
    conditions.push(`analysis_type = $${params.length}`);
  }
  if (riskLevel) {
    params.push(riskLevel.toUpperCase());
    conditions.push(`risk_level = $${params.length}`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  params.push(limit, offset);

  const sql = `
    SELECT
      id, analysis_type, overall_score, risk_level, status,
      analysis_provider, created_at,
      COALESCE(NULLIF(input_text,''), input_url, file_name) AS summary
    FROM analyses
    ${where}
    ORDER BY created_at DESC
    LIMIT $${params.length - 1} OFFSET $${params.length}
  `;

  const countSql = `SELECT COUNT(*) FROM analyses ${where}`;
  const countParams = params.slice(0, params.length - 2);

  const [{ rows }, { rows: countRows }] = await Promise.all([
    db.query(sql, params),
    db.query(countSql, countParams),
  ]);

  return {
    data: rows,
    total: parseInt(countRows[0].count, 10),
    page,
    limit,
  };
}

/**
 * Fetch a single analysis with all its findings.
 *
 * @param {string} id  UUID
 */
async function getAnalysisById(id) {
  const analysisSql = `
    SELECT
      id, analysis_type, input_text, input_url, file_name,
      deepfake_score, communication_score, platform_score,
      overall_score, risk_level, status, analysis_provider, created_at
    FROM analyses
    WHERE id = $1
  `;

  const findingsSql = `
    SELECT
      id, category, severity, title, description, reason_code, score_contribution, created_at
    FROM risk_findings
    WHERE analysis_id = $1
    ORDER BY score_contribution DESC
  `;

  const [{ rows: analysis }, { rows: findings }] = await Promise.all([
    db.query(analysisSql, [id]),
    db.query(findingsSql, [id]),
  ]);

  if (!analysis.length) return null;
  return { ...analysis[0], findings };
}

module.exports = { createAnalysis, listAnalyses, getAnalysisById };
