'use strict';
/**
 * controllers/analysisController.js
 *
 * Thin orchestration layer.
 * Validates → calls service → calls repository → formats response.
 * No business logic lives here.
 */

const messageService  = require('../services/messageAnalysisService');
const platformService = require('../services/platformAnalysisService');
const deepfakeService = require('../services/deepfakeAnalysisService');
const fusion          = require('../services/riskFusionEngine');
const repo            = require('../repositories/analysisRepository');
const { formatAnalysisResponse } = require('../utils/responseFormatter');
const { AppError } = require('../utils/errors');
const sebiMapper = require('../services/sebiGuidelineMapper');

// ── Validation helpers ────────────────────────────────────────────────────────

function validateMessage(message) {
  if (!message || typeof message !== 'string') {
    throw new AppError('message is required and must be a string.', 400);
  }
  const trimmed = message.trim();
  if (trimmed.length === 0) {
    throw new AppError('message must not be empty.', 400);
  }
  if (trimmed.length > 10000) {
    throw new AppError('message must not exceed 10 000 characters.', 400);
  }
  return trimmed;
}

function validateUrl(url) {
  if (!url || typeof url !== 'string') {
    throw new AppError('url is required and must be a string.', 400);
  }
  const trimmed = url.trim();
  if (trimmed.length === 0) {
    throw new AppError('url must not be empty.', 400);
  }
  // Basic URL shape check
  if (trimmed.length > 2048) {
    throw new AppError('url must not exceed 2 048 characters.', 400);
  }
  try {
    const parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    return parsed.toString();
  } catch {
    throw new AppError('url must be a valid HTTP/HTTPS URL.', 400);
  }
}

// ── Handlers ─────────────────────────────────────────────────────────────────

/**
 * POST /api/analyze/message
 */
async function analyzeMessage(req, res, next) {
  try {
    const text = validateMessage(req.body.message);

    const { communicationScore, findings } = messageService.analyzeMessage(text);

    const { overallScore, riskLevel } = fusion.calculateOverallRisk(
      { communicationScore },
      'MESSAGE'
    );

    const recommendation = fusion.generateRecommendation(riskLevel, 'MESSAGE');
    const explainability = sebiMapper.buildExplainability({
      riskLevel,
      overallScore,
      analysisType: 'MESSAGE',
      findings,
      modality: 'msg',
    });

    const analysisId = await repo.createAnalysis(
      {
        analysis_type:        'MESSAGE',
        input_text:           text,
        communication_score:  communicationScore,
        overall_score:        overallScore,
        risk_level:           riskLevel,
        analysis_provider:    'MVP_RULE_ENGINE',
      },
      explainability.findings
    );

    const record = await repo.getAnalysisById(analysisId);

    return res.status(201).json(
      formatAnalysisResponse(record, {
        communicationScore,
        overallScore,
        riskLevel,
        recommendation,
        explainability,
      })
    );
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/analyze/platform
 */
async function analyzePlatform(req, res, next) {
  try {
    const url            = validateUrl(req.body.url);
    const claimedCompany = req.body.claimedCompany || null;

    const { platformScore, findings } = platformService.analyzePlatform(url, claimedCompany);

    const { overallScore, riskLevel } = fusion.calculateOverallRisk(
      { platformScore },
      'PLATFORM'
    );

    const recommendation = fusion.generateRecommendation(riskLevel, 'PLATFORM');
    const explainability = sebiMapper.buildExplainability({
      riskLevel,
      overallScore,
      analysisType: 'PLATFORM',
      findings,
      modality: 'msg',
    });

    const analysisId = await repo.createAnalysis(
      {
        analysis_type:     'PLATFORM',
        input_url:         url,
        platform_score:    platformScore,
        overall_score:     overallScore,
        risk_level:        riskLevel,
        analysis_provider: 'MVP_RULE_ENGINE',
      },
      explainability.findings
    );

    const record = await repo.getAnalysisById(analysisId);

    return res.status(201).json(
      formatAnalysisResponse(record, {
        platformScore,
        overallScore,
        riskLevel,
        recommendation,
        explainability,
      })
    );
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/analyze/media
 */
async function analyzeMedia(req, res, next) {
  try {
    if (!req.file) {
      throw new AppError('A media file is required (field name: file).', 400);
    }

    const { deepfakeScore, analysisProvider, findings, modality } =
      await deepfakeService.analyzeMedia(req.file);

    const { overallScore, riskLevel } = fusion.calculateOverallRisk(
      { deepfakeScore },
      'MEDIA'
    );

    const recommendation = fusion.generateRecommendation(riskLevel, 'MEDIA');
    const explainability = sebiMapper.buildExplainability({
      riskLevel,
      overallScore,
      analysisType: 'MEDIA',
      findings,
      modality,
    });

    const analysisId = await repo.createAnalysis(
      {
        analysis_type:     'MEDIA',
        file_name:         req.file.originalname,
        deepfake_score:    deepfakeScore,
        overall_score:     overallScore,
        risk_level:        riskLevel,
        analysis_provider: analysisProvider,
      },
      explainability.findings
    );

    const record = await repo.getAnalysisById(analysisId);

    return res.status(201).json(
      formatAnalysisResponse(record, {
        deepfakeScore,
        overallScore,
        riskLevel,
        recommendation,
        explainability,
      })
    );
  } catch (err) {
    next(err);
  }
}

// ── History endpoints ─────────────────────────────────────────────────────────

/**
 * GET /api/analyses
 */
async function listAnalyses(req, res, next) {
  try {
    const page      = Math.max(1, parseInt(req.query.page,  10) || 1);
    const limit     = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));
    const type      = req.query.type      || undefined;
    const riskLevel = req.query.riskLevel || undefined;

    const result = await repo.listAnalyses({ page, limit, type, riskLevel });

    return res.json({
      success: true,
      data:    result.data,
      meta: {
        total: result.total,
        page:  result.page,
        limit: result.limit,
        pages: Math.ceil(result.total / result.limit),
      },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/analyses/:id
 */
async function getAnalysis(req, res, next) {
  try {
    const record = await repo.getAnalysisById(req.params.id);
    if (!record) {
      throw new AppError('Analysis not found.', 404);
    }

    // Re-derive scores/riskLevel from stored values for the response formatter
    const communicationScore = Number(record.communication_score);
    const platformScore      = Number(record.platform_score);
    const deepfakeScore      = Number(record.deepfake_score);
    const overallScore       = Number(record.overall_score);
    const riskLevel          = record.risk_level;

    const recommendation = fusion.generateRecommendation(riskLevel, record.analysis_type);
    const explainability = sebiMapper.buildExplainability({
      riskLevel,
      overallScore,
      analysisType: record.analysis_type,
      findings: (record.findings || []).map((f) => ({
        ...f,
        reasonCode: f.reason_code || f.reasonCode,
        scoreContribution: Number(f.score_contribution ?? f.scoreContribution ?? 0),
      })),
    });

    return res.json(
      formatAnalysisResponse(record, {
        communicationScore,
        platformScore,
        deepfakeScore,
        overallScore,
        riskLevel,
        recommendation,
        explainability,
      })
    );
  } catch (err) {
    next(err);
  }
}

module.exports = {
  analyzeMessage,
  analyzePlatform,
  analyzeMedia,
  listAnalyses,
  getAnalysis,
};
