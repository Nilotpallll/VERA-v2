/**
 * VERA Risk Utilities & Formatting Helpers
 * Strictly implements hedged risk terminology and semantic color tokens.
 */

export function getRiskLevel(score) {
  if (score >= 80) return 'CRITICAL';
  if (score >= 60) return 'HIGH';
  if (score >= 35) return 'MEDIUM';
  return 'LOW';
}

export function getRiskColor(score) {
  const level = typeof score === 'string' ? score : getRiskLevel(score);
  switch (level) {
    case 'CRITICAL':
      return '#DC2626'; // Deep Red
    case 'HIGH':
      return '#EF4444'; // Red
    case 'MEDIUM':
      return '#F59E0B'; // Amber
    case 'LOW':
    default:
      return '#10B981'; // Green
  }
}

export function getRiskBadgeClasses(scoreOrLevel) {
  const level = typeof scoreOrLevel === 'number' ? getRiskLevel(scoreOrLevel) : scoreOrLevel;
  switch (level) {
    case 'CRITICAL':
      return 'bg-red-950/80 text-red-400 border-red-800/60';
    case 'HIGH':
      return 'bg-red-950/50 text-red-400 border-red-800/40';
    case 'MEDIUM':
      return 'bg-amber-950/60 text-amber-300 border-amber-800/50';
    case 'LOW':
    default:
      return 'bg-emerald-950/60 text-emerald-300 border-emerald-800/50';
  }
}

export function getRiskMeterBg(score) {
  if (score >= 80) return 'bg-red-600';
  if (score >= 60) return 'bg-red-500';
  if (score >= 35) return 'bg-amber-500';
  return 'bg-emerald-500';
}

export function getRiskTitle(score) {
  const level = getRiskLevel(score);
  switch (level) {
    case 'CRITICAL':
      return 'Critical Risk Detected';
    case 'HIGH':
      return 'High-Risk Indicators Detected';
    case 'MEDIUM':
      return 'Elevated Risk — Caution Advised';
    case 'LOW':
    default:
      return 'Low Risk Indicators';
  }
}

export function getHedgedVerdict(score) {
  if (score >= 80) {
    return 'Critical indicators of fraudulent solicitation and/or deceptive synthesis detected. High probability of capital loss.';
  }
  if (score >= 60) {
    return 'Multiple suspicious signals identified consistent with known predatory investment patterns. Verification recommended.';
  }
  if (score >= 35) {
    return 'Moderate anomalies detected. Content displays unconventional marketing language. Independent validation recommended.';
  }
  return 'Minimal threat indicators observed. Content appears consistent with standard investor communications.';
}
