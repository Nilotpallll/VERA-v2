/**
 * VERA Mock Analysis Engine
 * Deterministic, fast, explainable multi-modal risk scoring service.
 */

import { DEMO_SCENARIOS } from '../data/mockData';
import { getRiskLevel, getHedgedVerdict } from '../utils/riskUtils';

export const SCAN_STAGES = [
  { id: 1, label: 'Ingesting payload & extracting metadata', duration: 450 },
  { id: 2, label: 'Running audio-visual & deepfake biometric scan', duration: 550 },
  { id: 3, label: 'Analyzing linguistic urgency & predatory promise heuristics', duration: 600 },
  { id: 4, label: 'Cross-referencing SEC/CFTC/FCA regulatory registries & domain age', duration: 500 },
  { id: 5, label: 'Synthesizing multi-modal risk fusion vectors', duration: 400 }
];

export function analyzeScenario(scenarioKey) {
  if (DEMO_SCENARIOS[scenarioKey]) {
    return DEMO_SCENARIOS[scenarioKey];
  }
  return DEMO_SCENARIOS.advisor;
}

export function analyzeCustomContent({ type, text, url, file, sender, platformName }) {
  // If user typed custom input, calculate dynamic deterministic score and findings
  let deepfakeScore = 15;
  let communicationScore = 30;
  let platformScore = 25;
  const findings = [];
  const contentToScan = `${text || ''} ${url || ''} ${sender || ''} ${platformName || ''}`.toLowerCase();

  if (type === 'media') {
    deepfakeScore = 85;
    communicationScore = 65;
    platformScore = 55;
    findings.push({
      id: 'cf-m1',
      title: 'Biometric Discontinuity Detected',
      category: 'Deepfake',
      severity: 'HIGH',
      description: 'Facial tracking analysis identified unnatural eye movement frequency and audio-visual phase mismatch.',
      evidence: `Analyzed artifact: ${file?.name || 'uploaded_video.mp4'}`,
      tags: ['Facial Tracking', 'Synthetic Media']
    });
  }

  // Check predatory keywords
  if (contentToScan.includes('guarantee') || contentToScan.includes('100%') || contentToScan.includes('zero risk') || contentToScan.includes('no loss')) {
    communicationScore = Math.max(communicationScore, 92);
    findings.push({
      id: 'cf-1',
      title: 'Unrealistic Capital Guarantee',
      category: 'Communication',
      severity: 'CRITICAL',
      description: 'Content guarantees investment returns without market downside risk, violating standard investor protection rules.',
      evidence: 'Detected phrases promising absolute returns with zero risk.',
      tags: ['Capital Guarantee', 'Deceptive Yield']
    });
  }

  if (contentToScan.includes('telegram') || contentToScan.includes('whatsapp') || contentToScan.includes('dm') || contentToScan.includes('@')) {
    communicationScore = Math.max(communicationScore, 85);
    platformScore = Math.max(platformScore, 75);
    findings.push({
      id: 'cf-2',
      title: 'Off-Platform Direct Messaging Redirection',
      category: 'Platform',
      severity: 'HIGH',
      description: 'Communication steers transaction to unmonitored end-to-end encrypted messaging channels.',
      evidence: 'Referenced unverified messaging handle for financial execution.',
      tags: ['Unregulated Channel', 'Direct Solicitation']
    });
  }

  if (contentToScan.includes('urgent') || contentToScan.includes('minutes') || contentToScan.includes('spots') || contentToScan.includes('hurry') || contentToScan.includes('today only')) {
    communicationScore = Math.max(communicationScore, 88);
    findings.push({
      id: 'cf-3',
      title: 'High-Pressure Urgency Tactics',
      category: 'Communication',
      severity: 'HIGH',
      description: 'Artificial time limitation intended to bypass deliberate due diligence.',
      evidence: 'Detected artificial scarcity / rapid countdown demands.',
      tags: ['Psychological Urgency', 'Scarcity Bias']
    });
  }

  if (url || contentToScan.includes('http') || contentToScan.includes('.top') || contentToScan.includes('.xyz')) {
    platformScore = Math.max(platformScore, 82);
    findings.push({
      id: 'cf-4',
      title: 'Unverified Domain & Infrastructure',
      category: 'Platform',
      severity: 'HIGH',
      description: 'Domain displays characteristics of recent creation or unverified hosting registry.',
      evidence: `Target domain: ${url || 'Extracted URL reference'}`,
      tags: ['Domain Risk', 'Unverified Registrar']
    });
  }

  // If no triggers were hit, provide standard baseline findings
  if (findings.length === 0) {
    findings.push({
      id: 'cf-safe',
      title: 'Baseline Heuristic Clearance',
      category: 'Communication',
      severity: 'LOW',
      description: 'No known predatory phrases, extreme guarantees, or high-risk channel redirections were detected in initial scan.',
      evidence: 'Standard linguistic distribution with 0 regulatory blacklist matches.',
      tags: ['Normal Baseline', 'Cleared Heuristics']
    });
  }

  // Calculate weighted overall score
  const overall = Math.round(
    type === 'media'
      ? deepfakeScore * 0.5 + communicationScore * 0.25 + platformScore * 0.25
      : type === 'platform'
      ? platformScore * 0.6 + communicationScore * 0.3 + deepfakeScore * 0.1
      : communicationScore * 0.5 + platformScore * 0.35 + deepfakeScore * 0.15
  );

  const threatLevel = getRiskLevel(overall);

  return {
    id: `scan-custom-${Date.now()}`,
    type: type || 'message',
    title: text ? (text.slice(0, 48) + '...') : (url || 'Custom Content Scan'),
    shortDesc: 'User-submitted real-time content analysis.',
    inputData: {
      messageText: text || '',
      url: url || '',
      fileName: file?.name || '',
      sender: sender || '',
      platformName: platformName || ''
    },
    scores: {
      overall,
      deepfake: deepfakeScore,
      communication: communicationScore,
      platform: platformScore,
      confidence: 94.5
    },
    threatLevel,
    summary: getHedgedVerdict(overall),
    findings,
    recommendations: [
      {
        action: overall >= 60 ? 'Halt Transactions & Verify' : 'Standard Due Diligence',
        priority: overall >= 60 ? 'URGENT' : 'RECOMMENDED',
        detail: overall >= 60
          ? 'Exercise extreme caution. Do not transfer non-refundable assets or share private keys.'
          : 'Always verify broker registration on FINRA BrokerCheck before depositing funds.'
      },
      {
        action: 'Cross-Check Official Domain',
        priority: 'RECOMMENDED',
        detail: 'Confirm domain spelling matches official corporate records.'
      }
    ]
  };
}
