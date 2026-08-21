'use strict';
/**
 * services/messageAnalysisService.js
 *
 * Deterministic rule-based fraud signal detection for investment scam messages.
 *
 * REPLACE THIS FILE when an NLP/Transformer model is ready.
 * The public interface is:  analyzeMessage(text) → { communicationScore, findings }
 */

// ── Signal definitions ───────────────────────────────────────────────────────
//
//  Each signal has:
//    patterns        – case-insensitive string fragments to match
//    category        – maps to risk_findings.category
//    severity        – LOW / MEDIUM / HIGH / CRITICAL
//    title           – short finding headline
//    description     – human-readable explanation
//    scoreContrib    – points added to communicationScore when triggered
//
const SIGNALS = [
  {
    id: 'GUARANTEED_RETURNS',
    patterns: [
      'guaranteed return', 'guaranteed profit', 'guaranteed income',
      'risk free', 'risk-free', 'no risk', 'zero risk',
      'assured return', 'assured profit',
    ],
    category: 'SCAM_LANGUAGE',
    severity: 'HIGH',
    title: 'Guaranteed-return language detected',
    description:
      'The message promises guaranteed investment returns. Legitimate investments carry risk; guaranteed returns are a hallmark of fraudulent schemes.',
    scoreContrib: 28,
  },
  {
    id: 'UNREALISTIC_RETURNS',
    patterns: [
      'double your money', '2x return', '3x return', '5x return',
      '10x return', '100% return', '200% return',
      '40% monthly', '30% monthly', '20% monthly',
      '40% return', 'triple your money', '10x profit',
    ],
    category: 'SCAM_LANGUAGE',
    severity: 'HIGH',
    title: 'Unrealistically high return claims',
    description:
      'The message claims returns that are far above market norms. Such claims are a strong indicator of investment fraud.',
    scoreContrib: 25,
  },
  {
    id: 'URGENCY',
    patterns: [
      'invest today', 'act now', 'act immediately', 'respond immediately',
      'last chance', 'don\'t miss', 'don\'t wait', 'limited time',
      'expires soon', 'offer expires', 'hurry', 'urgent', 'asap',
    ],
    category: 'URGENCY_PRESSURE',
    severity: 'MEDIUM',
    title: 'Urgency / pressure language detected',
    description:
      'The message uses high-pressure urgency tactics to prevent you from doing due diligence.',
    scoreContrib: 18,
  },
  {
    id: 'SCARCITY',
    patterns: [
      'limited slots', 'only 5 investors', 'only 10 spots', 'limited seats',
      'exclusive group', 'exclusive offer', 'only for selected', 'few spots',
      'last few seats', 'limited membership',
    ],
    category: 'URGENCY_PRESSURE',
    severity: 'MEDIUM',
    title: 'Artificial scarcity claim',
    description:
      'The message creates artificial scarcity to pressure a quick decision without verification.',
    scoreContrib: 15,
  },
  {
    id: 'ADVISOR_IMPERSONATION',
    patterns: [
      'sebi registered', 'sebi certified', 'sebi approved',
      'registered investment advisor', 'registered advisor',
      'authorized advisor', 'authorized by sebi', 'rbi approved',
      'official representative', 'certified financial advisor',
      'government approved', 'licensed advisor',
    ],
    category: 'IMPERSONATION',
    severity: 'HIGH',
    title: 'Potential financial advisor impersonation',
    description:
      'The message claims regulatory registration or official status. Verify any such claims directly on the SEBI website before acting.',
    scoreContrib: 22,
  },
  {
    id: 'PAYMENT_REQUEST',
    patterns: [
      'send money', 'transfer money', 'transfer funds', 'wire transfer',
      'upi', 'gpay', 'phonepe', 'paytm', 'personal account',
      'bank transfer', 'send amount', 'deposit now',
    ],
    category: 'PAYMENT_REQUEST',
    severity: 'HIGH',
    title: 'Suspicious payment request',
    description:
      'The message requests a direct money transfer, often to a personal account. Legitimate investment platforms do not solicit funds this way.',
    scoreContrib: 25,
  },
  {
    id: 'INVESTMENT_SOLICITATION',
    patterns: [
      'invest now', 'invest with us', 'investment opportunity',
      'trading opportunity', 'profit opportunity', 'wealth opportunity',
      'join our scheme', 'join our fund', 'trading tips', 'hot tips',
      'stock tips', 'sure shot tips',
    ],
    category: 'UNSOLICITED_SOLICITATION',
    severity: 'MEDIUM',
    title: 'Unsolicited investment solicitation',
    description:
      'The message solicits investment without prior relationship. Unsolicited investment offers are a red flag for fraud.',
    scoreContrib: 15,
  },
  {
    id: 'APP_DOWNLOAD',
    patterns: [
      'download our app', 'install our app', 'exclusive app',
      'trading app', 'our platform', 'download now', 'click the link',
    ],
    category: 'SUSPICIOUS_REDIRECTION',
    severity: 'MEDIUM',
    title: 'Suspicious app / link redirection',
    description:
      'The message directs you to download an unofficial app or click an unverified link.',
    scoreContrib: 12,
  },
];

// ─────────────────────────────────────────────────────────────────────────────

/**
 * Normalise text for matching (lowercase, remove punctuation noise).
 */
function normalise(text) {
  return text.toLowerCase().replace(/[₹,]/g, ' ');
}

/**
 * Main service function.
 *
 * REPLACE with NLP/Transformer call when ready.
 *
 * @param {string} text  Raw message from the user
 * @returns {{ communicationScore: number, findings: object[] }}
 */
function analyzeMessage(text) {
  const normalised = normalise(text);
  const triggered = [];

  for (const signal of SIGNALS) {
    const matched = signal.patterns.some((p) => normalised.includes(p));
    if (matched) {
      triggered.push({
        category:          signal.category,
        severity:          signal.severity,
        title:             signal.title,
        description:       signal.description,
        scoreContribution: signal.scoreContrib,
      });
    }
  }

  // Score = sum of contributions, capped at 100.
  // Isolated single signals are softened; multiple corroborating signals stack.
  let rawScore = triggered.reduce((acc, f) => acc + f.scoreContribution, 0);

  // Penalise fewer signals slightly — multiple overlapping signals are stronger evidence
  if (triggered.length === 1) rawScore = Math.round(rawScore * 0.75);

  const communicationScore = Math.min(100, rawScore);

  return { communicationScore, findings: triggered };
}

module.exports = { analyzeMessage };
