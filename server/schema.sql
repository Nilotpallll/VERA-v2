-- VERA Database Schema
-- Run this file to initialise the PostgreSQL database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─────────────────────────────────────────
-- TABLE: analyses
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS analyses (
  id                UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  analysis_type     VARCHAR(20) NOT NULL CHECK (analysis_type IN ('MESSAGE', 'MEDIA', 'PLATFORM')),
  input_text        TEXT,
  input_url         TEXT,
  file_name         VARCHAR(255),
  deepfake_score    NUMERIC(5,2) DEFAULT 0,
  communication_score NUMERIC(5,2) DEFAULT 0,
  platform_score    NUMERIC(5,2) DEFAULT 0,
  overall_score     NUMERIC(5,2) NOT NULL DEFAULT 0,
  risk_level        VARCHAR(10) NOT NULL CHECK (risk_level IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
  status            VARCHAR(20) NOT NULL DEFAULT 'COMPLETED',
  analysis_provider VARCHAR(50) NOT NULL DEFAULT 'MVP_RULE_ENGINE',
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- TABLE: risk_findings
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS risk_findings (
  id                UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  analysis_id       UUID        NOT NULL REFERENCES analyses(id) ON DELETE CASCADE,
  category          VARCHAR(50) NOT NULL,
  severity          VARCHAR(10) NOT NULL CHECK (severity IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
  title             TEXT        NOT NULL,
  description       TEXT        NOT NULL,
  reason_code       VARCHAR(64),
  score_contribution NUMERIC(5,2) NOT NULL DEFAULT 0,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- INDEXES
-- ─────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_analyses_created_at     ON analyses(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analyses_analysis_type  ON analyses(analysis_type);
CREATE INDEX IF NOT EXISTS idx_analyses_risk_level     ON analyses(risk_level);
CREATE INDEX IF NOT EXISTS idx_risk_findings_analysis  ON risk_findings(analysis_id);

ALTER TABLE risk_findings
  ADD COLUMN IF NOT EXISTS reason_code VARCHAR(64);
