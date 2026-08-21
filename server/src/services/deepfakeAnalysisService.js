'use strict';
/**
 * services/deepfakeAnalysisService.js
 *
 * ┌──────────────────────────────────────────────────────────────────────┐
 * │  MVP SIMULATION — NOT A REAL DEEPFAKE MODEL                         │
 * │                                                                      │
 * │  This file is a clean interface stub.                                │
 * │  Replace analyzeMedia() with a real call to a Python/FastAPI service │
 * │  or a cloud Vision/Video API when ready.                             │
 * │                                                                      │
 * │  Contract:                                                           │
 * │    analyzeMedia(file) → { deepfakeScore, analysisProvider, findings }│
 * │                                                                      │
 * │  The rest of the codebase depends ONLY on this interface.            │
 * └──────────────────────────────────────────────────────────────────────┘
 *
 * TOMORROW:
 *   Node API → Python/FastAPI → Deepfake Model → Prediction
 *   Replace the body of analyzeMedia() with an axios call to FastAPI.
 */

const path = require('path');

// Deterministic simulation — produces a consistent score for the demo.
// Driven by file extension to give a realistic variance.
const SIMULATION_MAP = {
  '.mp4': { score: 91, severity: 'CRITICAL' },
  '.mov': { score: 84, severity: 'CRITICAL' },
  '.avi': { score: 78, severity: 'HIGH'     },
  '.wav': { score: 35, severity: 'MEDIUM'   },
  '.mp3': { score: 28, severity: 'LOW'      },
};

const DEFAULT_SIMULATION = { score: 72, severity: 'HIGH' };

/**
 * ── PUBLIC INTERFACE ──────────────────────────────────────────────────────
 *
 * Analyse a media file for deepfake / synthetic-media indicators.
 *
 * @param {{ originalname: string, size: number, mimetype: string }} file
 *   The Multer file object from the upload middleware.
 * @returns {{ deepfakeScore: number, analysisProvider: string, findings: object[] }}
 */
async function analyzeMedia(file) {
  // ── In production: replace everything below with a real model call ────────
  //
  //   const response = await axios.post(process.env.DEEPFAKE_API_URL, formData);
  //   return mapResponseToInterface(response.data);
  //
  // ── MVP simulation ────────────────────────────────────────────────────────

  const ext = path.extname(file.originalname).toLowerCase();
  const sim = SIMULATION_MAP[ext] || DEFAULT_SIMULATION;

  // Add slight variation based on file size so outputs feel realistic
  const sizeVariance = Math.floor((file.size % 13) - 6); // -6 to +6
  const deepfakeScore = Math.min(100, Math.max(0, sim.score + sizeVariance));

  const findings = buildSimulatedFindings(deepfakeScore, sim.severity, file);

  return {
    deepfakeScore,
    analysisProvider: 'MVP_SIMULATION',
    findings,
  };
}

// ── Private helpers ──────────────────────────────────────────────────────────

function buildSimulatedFindings(score, severity, file) {
  const findings = [];

  if (score >= 80) {
    findings.push({
      category:          'DEEPFAKE',
      severity:          'CRITICAL',
      title:             'High probability of synthetic / AI-generated content',
      description:
        'The media exhibits patterns strongly associated with AI-generated or face-swapped content. The facial movements, lighting inconsistencies, and audio-visual synchronisation suggest manipulation.',
      scoreContribution: 40,
    });
    findings.push({
      category:          'DEEPFAKE',
      severity:          'HIGH',
      title:             'Facial region artefacts detected',
      description:
        'Boundary artefacts around the facial region were identified — a common signature of GAN-based face-swap techniques.',
      scoreContribution: 30,
    });
    findings.push({
      category:          'DEEPFAKE',
      severity:          'HIGH',
      title:             'Irregular blinking pattern',
      description:
        'The eye-blink frequency and pattern deviate from natural human norms, which is a known indicator of deepfake video.',
      scoreContribution: 21,
    });
  } else if (score >= 60) {
    findings.push({
      category:          'DEEPFAKE',
      severity:          'HIGH',
      title:             'Possible synthetic content indicators',
      description:
        'Moderate signals of AI-generated content were detected. The content may have been processed or manipulated.',
      scoreContribution: 35,
    });
    findings.push({
      category:          'DEEPFAKE',
      severity:          'MEDIUM',
      title:             'Audio-visual timing inconsistencies',
      description:
        'Minor mismatches between lip movement and audio were detected, which can indicate AI-generated audio dubbing.',
      scoreContribution: 25,
    });
  } else if (score >= 30) {
    findings.push({
      category:          'DEEPFAKE',
      severity:          'MEDIUM',
      title:             'Minor synthetic content indicators',
      description:
        'Low-level indicators of content manipulation were detected. The content may be authentic but warrants further review.',
      scoreContribution: 20,
    });
  } else {
    findings.push({
      category:          'DEEPFAKE',
      severity:          'LOW',
      title:             'No significant synthetic content indicators',
      description:
        'The media does not exhibit strong signals of AI generation. Standard caution is still advised.',
      scoreContribution: 5,
    });
  }

  // Always note the provider is simulated
  findings.push({
    category:          'ANALYSIS_NOTE',
    severity:          'LOW',
    title:             'Analysis performed by MVP simulation engine',
    description:
      'This result was generated by a deterministic simulation. Replace DeepfakeAnalysisService with a real model for production accuracy.',
    scoreContribution: 0,
  });

  return findings;
}

module.exports = { analyzeMedia };
