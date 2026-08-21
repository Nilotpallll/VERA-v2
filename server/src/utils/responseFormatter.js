'use strict';
/**
 * utils/responseFormatter.js
 *
 * Single source of truth for the API response shape.
 * Every analysis endpoint must call formatAnalysisResponse().
 * This guarantees a consistent structure for the frontend team.
 */

/**
 * Convert a DB record + computed scores into the standard API response envelope.
 *
 * @param {object} record  Row(s) from analyses + findings joined
 * @param {object} computed
 * @param {number} [computed.communicationScore]
 * @param {number} [computed.platformScore]
 * @param {number} [computed.deepfakeScore]
 * @param {number} computed.overallScore
 * @param {string} computed.riskLevel
 * @param {string} computed.recommendation
 * @returns {object}
 */
function formatAnalysisResponse(record, computed) {
  // Prefer computed values (fresh from service) over DB values for the response
  const communicationScore = computed.communicationScore ?? Number(record.communication_score) ?? 0;
  const platformScore      = computed.platformScore      ?? Number(record.platform_score)      ?? 0;
  const deepfakeScore      = computed.deepfakeScore      ?? Number(record.deepfake_score)      ?? 0;
  const overallScore       = computed.overallScore       ?? Number(record.overall_score);
  const riskLevel          = computed.riskLevel          ?? record.risk_level;
  const recommendation     = computed.recommendation     ?? '';

  // Normalise findings from DB (snake_case) or service (camelCase)
  const findings = (record.findings || []).map((f) => ({
    category:          f.category,
    severity:          f.severity,
    title:             f.title,
    description:       f.description,
    scoreContribution: Number(f.score_contribution ?? f.scoreContribution ?? 0),
  }));

  return {
    success: true,
    data: {
      id:   record.id,
      type: record.analysis_type,

      scores: {
        deepfake:      deepfakeScore,
        communication: communicationScore,
        platform:      platformScore,
        overall:       overallScore,
      },

      riskLevel,
      findings,
      recommendation,

      analysisProvider: record.analysis_provider,
      createdAt:        record.created_at,
    },
  };
}

module.exports = { formatAnalysisResponse };
