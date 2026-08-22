'use strict';
/**
 * controllers/demoController.js
 *
 * ⚠️  HACKATHON DEMO ONLY — remove or gate behind a flag in production.
 *
 * POST /api/demo/analyze
 * Runs the full analysis pipeline against a canned high-risk scenario so the
 * team can demo VERA without preparing test data.
 */

const messageService  = require('../services/messageAnalysisService');
const platformService = require('../services/platformAnalysisService');
const deepfakeService = require('../services/deepfakeAnalysisService');
const fusion          = require('../services/riskFusionEngine');
const repo            = require('../repositories/analysisRepository');
const { formatAnalysisResponse } = require('../utils/responseFormatter');
const sebiMapper      = require('../services/sebiGuidelineMapper');

// ── Canned demo scenario ──────────────────────────────────────────────────────

const DEMO_MESSAGE =
  'I am a registered investment advisor. Invest ₹50,000 today and receive ' +
  'guaranteed 40% returns. Only 5 slots remaining. Send the amount through ' +
  'UPI and download our exclusive trading app.';

const DEMO_URL     = 'https://sebi-profit-invest-official.xyz/register';
const DEMO_COMPANY = 'SEBI Official';

// Fake media file metadata for the deepfake simulation
const DEMO_FILE = {
  originalname: 'advisor_promo.mp4',
  mimetype:     'video/mp4',
  size:         12_450_000, // ~12 MB
};

// ── Handler ───────────────────────────────────────────────────────────────────

async function demoAnalyze(req, res, next) {
  try {
    // 1. Run all three analysis services
    const { communicationScore, findings: msgFindings } =
      messageService.analyzeMessage(DEMO_MESSAGE);

    const { platformScore, findings: platFindings } =
      platformService.analyzePlatform(DEMO_URL, DEMO_COMPANY);

    const { deepfakeScore, analysisProvider, findings: mediaFindings, modality: mediaModality } =
      await deepfakeService.analyzeMedia(DEMO_FILE);

    // 2. Fuse scores (COMBINED profile — all three components matter)
    const { overallScore, riskLevel } = fusion.calculateOverallRisk(
      { communicationScore, platformScore, deepfakeScore },
      'COMBINED'
    );

    const recommendation = fusion.generateRecommendation(riskLevel, 'MESSAGE');

    // 3. Merge findings from all three engines
    const allFindings = [
      ...msgFindings,
      ...platFindings,
      // Exclude the "MVP_SIMULATION note" from media for a cleaner demo
      ...mediaFindings.filter((f) => f.category !== 'ANALYSIS_NOTE'),
    ];

    const explainability = sebiMapper.buildExplainability({
      riskLevel,
      overallScore,
      analysisType: 'MEDIA',
      findings: allFindings,
      modality: mediaModality || 'vid',
    });

    // 4. Persist to DB so the history endpoint reflects the demo run
    const analysisId = await repo.createAnalysis(
      {
        analysis_type:        'MESSAGE',   // dominant type for the demo
        input_text:           DEMO_MESSAGE,
        input_url:            DEMO_URL,
        deepfake_score:       deepfakeScore,
        communication_score:  communicationScore,
        platform_score:       platformScore,
        overall_score:        overallScore,
        risk_level:           riskLevel,
        analysis_provider:    `DEMO | MSG:MVP_RULE_ENGINE | PLATFORM:MVP_RULE_ENGINE | MEDIA:${analysisProvider}`,
      },
      explainability.findings
    );

    const record = await repo.getAnalysisById(analysisId);

    // 5. Return consistent response shape
    return res.status(201).json({
      ...formatAnalysisResponse(record, {
        communicationScore,
        platformScore,
        deepfakeScore,
        overallScore,
        riskLevel,
        recommendation,
        explainability,
      }),
      _demo: true,
      _scenario: {
        message: DEMO_MESSAGE,
        url:     DEMO_URL,
        company: DEMO_COMPANY,
        media:   DEMO_FILE.originalname,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { demoAnalyze };
