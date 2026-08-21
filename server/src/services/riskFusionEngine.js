'use strict';
/**
 * services/riskFusionEngine.js
 *
 * CENTRALISED scoring logic.
 * All score → riskLevel mapping lives here — nowhere else.
 *
 * Weights are purposely configurable so real ML scores can slot in without
 * touching any other file.
 */

// ── Risk-level thresholds ────────────────────────────────────────────────────
const THRESHOLDS = {
  LOW:      [0,  30],
  MEDIUM:   [31, 60],
  HIGH:     [61, 80],
  CRITICAL: [81, 100],
};

/**
 * Convert a numeric score to a risk level string.
 * @param {number} score  0-100
 * @returns {'LOW'|'MEDIUM'|'HIGH'|'CRITICAL'}
 */
function scoreToRiskLevel(score) {
  const s = Math.min(100, Math.max(0, score));
  if (s <= 30) return 'LOW';
  if (s <= 60) return 'MEDIUM';
  if (s <= 80) return 'HIGH';
  return 'CRITICAL';
}

// ── Per-analysis-type weight profiles ────────────────────────────────────────
//
//  Each profile maps component scores → relative weight.
//  They must sum to 1.  Adjust here to tune risk calculation.
//
const WEIGHT_PROFILES = {
  MESSAGE: {
    communication: 0.85,
    platform:      0.10,
    deepfake:      0.05,
  },
  PLATFORM: {
    communication: 0.10,
    platform:      0.85,
    deepfake:      0.05,
  },
  MEDIA: {
    communication: 0.05,
    platform:      0.05,
    deepfake:      0.90,
  },
  // Generic / demo — equal-ish weighting
  COMBINED: {
    communication: 0.40,
    platform:      0.30,
    deepfake:      0.30,
  },
};

/**
 * Calculate an overall risk score from component scores.
 *
 * @param {object} scores
 * @param {number} [scores.communicationScore]
 * @param {number} [scores.platformScore]
 * @param {number} [scores.deepfakeScore]
 * @param {'MESSAGE'|'PLATFORM'|'MEDIA'|'COMBINED'} [type]
 * @returns {{ overallScore: number, riskLevel: string }}
 */
function calculateOverallRisk(scores = {}, type = 'COMBINED') {
  const weights = WEIGHT_PROFILES[type] || WEIGHT_PROFILES.COMBINED;

  const comm     = Number(scores.communicationScore ?? 0);
  const platform = Number(scores.platformScore      ?? 0);
  const deepfake = Number(scores.deepfakeScore      ?? 0);

  const overall = Math.round(
    comm     * weights.communication +
    platform * weights.platform      +
    deepfake * weights.deepfake
  );

  return {
    overallScore: Math.min(100, Math.max(0, overall)),
    riskLevel: scoreToRiskLevel(overall),
  };
}

/**
 * Generate a human-readable recommendation based on risk level.
 *
 * @param {string} riskLevel
 * @param {string} analysisType
 * @returns {string}
 */
function generateRecommendation(riskLevel, analysisType) {
  const recommendations = {
    LOW: {
      MESSAGE:  'No strong fraud signals detected. Continue to exercise standard caution before acting on investment advice.',
      PLATFORM: 'The platform shows no obvious suspicious indicators, but always verify independently before investing.',
      MEDIA:    'No deepfake indicators detected. Continue to verify the identity of anyone offering investment advice.',
    },
    MEDIUM: {
      MESSAGE:  'Some suspicious language patterns detected. Do not transfer funds until the sender\'s identity and credentials are independently verified.',
      PLATFORM: 'The platform has some suspicious characteristics. Verify its registration and legitimacy before proceeding.',
      MEDIA:    'Moderate synthetic media indicators detected. Treat any investment claims in this content with caution.',
    },
    HIGH: {
      MESSAGE:  'Multiple fraud indicators detected. Do NOT transfer any funds. Verify the claimed identity through official channels before responding.',
      PLATFORM: 'The platform shows multiple characteristics associated with suspicious investment websites. Do not register or transfer funds.',
      MEDIA:    'Strong deepfake indicators detected. The content may be artificially generated. Do not act on any investment advice from this source.',
    },
    CRITICAL: {
      MESSAGE:  'CRITICAL RISK: This message exhibits hallmarks of an investment scam. Do NOT transfer funds. Report to SEBI at scores.sebi.gov.in and Cybercrime at cybercrime.gov.in.',
      PLATFORM: 'CRITICAL RISK: This platform is highly suspicious. Do NOT invest or provide personal details. Report to SEBI.',
      MEDIA:    'CRITICAL RISK: Likely synthetic / deepfake content. Do not act on any investment claims. Report to cybercrime.gov.in.',
    },
  };

  return (
    recommendations[riskLevel]?.[analysisType] ||
    'High risk detected. Verify all claims independently before taking any financial action.'
  );
}

module.exports = { calculateOverallRisk, scoreToRiskLevel, generateRecommendation };
