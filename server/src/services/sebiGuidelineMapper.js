'use strict';

const mappingConfig = require('../config/sebiGuidelines.json');

function getModalityForType(analysisType) {
  switch ((analysisType || '').toUpperCase()) {
    case 'MESSAGE':
      return 'msg';
    case 'MEDIA':
      return 'vid';
    default:
      return 'msg';
  }
}

function mapReasonCode(reasonCode) {
  const entry = mappingConfig.reasonCodeMappings[reasonCode];
  if (entry) {
    return {
      reasonCode,
      summary: entry.summary,
      guidelines: entry.guidelines,
    };
  }

  return {
    reasonCode,
    summary: 'Signal mapped to general investor caution guidance.',
    guidelines: mappingConfig.default.guidelines,
  };
}

function enrichFindingsWithGuidelines(findings = []) {
  return findings.map((finding) => {
    const reasonCode = finding.reasonCode || 'UNKNOWN_SIGNAL';
    const mapped = mapReasonCode(reasonCode);

    return {
      ...finding,
      reasonCode,
      whyFlagged: mapped.summary,
      sebiGuidelines: mapped.guidelines,
    };
  });
}

function buildExplainability({ riskLevel, overallScore, analysisType, findings, modality }) {
  const enrichedFindings = enrichFindingsWithGuidelines(findings);
  const reasonCodes = [...new Set(enrichedFindings.map((f) => f.reasonCode).filter(Boolean))];

  const guidelineMap = new Map();
  for (const finding of enrichedFindings) {
    for (const guideline of finding.sebiGuidelines || []) {
      guidelineMap.set(guideline.id, guideline);
    }
  }

  return {
    risk_label: riskLevel,
    risk_score: Number(overallScore),
    reason_codes: reasonCodes,
    modality: modality || getModalityForType(analysisType),
    sebi_guidelines: Array.from(guidelineMap.values()),
    findings: enrichedFindings,
  };
}

module.exports = {
  buildExplainability,
  enrichFindingsWithGuidelines,
  mapReasonCode,
};
