'use strict';
/**
 * utils/responseFormatter.js
 */

function formatAnalysisResponse(record, computed) {
  const communicationScore = computed.communicationScore ?? Number(record.communication_score) ?? 0;
  const platformScore = computed.platformScore ?? Number(record.platform_score) ?? 0;
  const deepfakeScore = computed.deepfakeScore ?? Number(record.deepfake_score) ?? 0;
  const overallScore = computed.overallScore ?? Number(record.overall_score);
  const riskLevel = computed.riskLevel ?? record.risk_level;
  const recommendation = computed.recommendation ?? '';

  const findings = (record.findings || []).map((f) => ({
    category: f.category,
    severity: f.severity,
    title: f.title,
    description: f.description,
    reasonCode: f.reason_code || f.reasonCode || 'UNKNOWN_SIGNAL',
    whyFlagged: f.why_flagged || f.whyFlagged,
    sebiGuidelines: f.sebi_guidelines || f.sebiGuidelines || [],
    scoreContribution: Number(f.score_contribution ?? f.scoreContribution ?? 0),
  }));

  const explainability = computed.explainability || {
    risk_label: riskLevel,
    risk_score: overallScore,
    reason_codes: [...new Set(findings.map((f) => f.reasonCode))],
    modality: record.analysis_type === 'MEDIA' ? 'vid' : 'msg',
    sebi_guidelines: [],
    findings,
  };

  return {
    success: true,
    data: {
      id: record.id,
      type: record.analysis_type,
      modality: explainability.modality,

      scores: {
        deepfake: deepfakeScore,
        communication: communicationScore,
        platform: platformScore,
        overall: overallScore,
      },

      riskLevel,
      findings: explainability.findings,
      recommendation,

      risk_label: explainability.risk_label,
      risk_score: explainability.risk_score,
      reason_codes: explainability.reason_codes,
      explainability: {
        modality: explainability.modality,
        risk_label: explainability.risk_label,
        risk_score: explainability.risk_score,
        reason_codes: explainability.reason_codes,
        sebi_guidelines: explainability.sebi_guidelines,
      },

      analysisProvider: record.analysis_provider,
      createdAt: record.created_at,
    },
  };
}

module.exports = { formatAnalysisResponse };
