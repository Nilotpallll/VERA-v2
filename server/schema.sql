-- ============================================================
-- VERA DATABASE SCHEMA
-- Supabase PostgreSQL
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";


-- ============================================================
-- LIVE VERA ANALYSIS
-- ============================================================

CREATE TABLE IF NOT EXISTS analyses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    analysis_type VARCHAR(20) NOT NULL
        CHECK (analysis_type IN ('MESSAGE', 'MEDIA', 'PLATFORM')),

    input_text TEXT,
    input_url TEXT,
    file_name VARCHAR(255),

    deepfake_score NUMERIC(5,2) DEFAULT 0,
    communication_score NUMERIC(5,2) DEFAULT 0,
    platform_score NUMERIC(5,2) DEFAULT 0,

    overall_score NUMERIC(5,2) NOT NULL DEFAULT 0,

    risk_level VARCHAR(10) NOT NULL
        CHECK (risk_level IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),

    status VARCHAR(20) NOT NULL DEFAULT 'COMPLETED',

    analysis_provider VARCHAR(50)
        NOT NULL DEFAULT 'MVP_RULE_ENGINE',

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ============================================================
-- RISK FINDINGS
-- ============================================================

CREATE TABLE IF NOT EXISTS risk_findings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    analysis_id UUID NOT NULL
        REFERENCES analyses(id)
        ON DELETE CASCADE,

    category VARCHAR(50) NOT NULL,

    severity VARCHAR(10) NOT NULL
        CHECK (severity IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),

    title TEXT NOT NULL,
    description TEXT NOT NULL,

    score_contribution NUMERIC(5,2) NOT NULL DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ============================================================
-- DATASETS
-- ============================================================

CREATE TABLE IF NOT EXISTS datasets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name TEXT NOT NULL UNIQUE,

    source TEXT,

    category TEXT NOT NULL,

    description TEXT,

    version TEXT,

    sample_count BIGINT DEFAULT 0,

    status TEXT DEFAULT 'pending',

    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============================================================
-- DATASET SAMPLES
-- ============================================================

CREATE TABLE IF NOT EXISTS dataset_samples (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    dataset_id UUID NOT NULL
        REFERENCES datasets(id)
        ON DELETE CASCADE,

    sample_type TEXT NOT NULL,

    content TEXT,

    label TEXT,

    label_numeric INTEGER,

    manipulation_type TEXT,

    file_path TEXT,

    metadata JSONB DEFAULT '{}'::jsonb,

    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============================================================
-- MODEL VERSIONS
-- ============================================================

CREATE TABLE IF NOT EXISTS model_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    model_name TEXT NOT NULL,

    model_type TEXT NOT NULL,

    version TEXT NOT NULL,

    accuracy NUMERIC,
    precision_score NUMERIC,
    recall_score NUMERIC,
    f1_score NUMERIC,

    training_dataset TEXT,

    model_path TEXT,

    status TEXT DEFAULT 'inactive',

    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============================================================
-- DETECTION RESULTS
-- ============================================================

CREATE TABLE IF NOT EXISTS detection_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    sample_id UUID
        REFERENCES dataset_samples(id)
        ON DELETE SET NULL,

    model_id UUID
        REFERENCES model_versions(id)
        ON DELETE SET NULL,

    detection_type TEXT NOT NULL,

    prediction TEXT,

    confidence NUMERIC,

    risk_score NUMERIC,

    explanation JSONB DEFAULT '{}'::jsonb,

    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============================================================
-- THREAT INDICATORS
-- ============================================================

CREATE TABLE IF NOT EXISTS threat_indicators (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    indicator_type TEXT NOT NULL,

    indicator_value TEXT NOT NULL,

    severity TEXT DEFAULT 'medium',

    description TEXT,

    metadata JSONB DEFAULT '{}'::jsonb,

    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_analyses_created_at
    ON analyses(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_analyses_analysis_type
    ON analyses(analysis_type);

CREATE INDEX IF NOT EXISTS idx_analyses_risk_level
    ON analyses(risk_level);

CREATE INDEX IF NOT EXISTS idx_risk_findings_analysis
    ON risk_findings(analysis_id);

CREATE INDEX IF NOT EXISTS idx_samples_dataset
    ON dataset_samples(dataset_id);

CREATE INDEX IF NOT EXISTS idx_samples_label
    ON dataset_samples(label);

CREATE INDEX IF NOT EXISTS idx_samples_type
    ON dataset_samples(sample_type);

CREATE INDEX IF NOT EXISTS idx_detection_sample
    ON detection_results(sample_id);

CREATE INDEX IF NOT EXISTS idx_detection_type
    ON detection_results(detection_type);

CREATE INDEX IF NOT EXISTS idx_threat_indicator_type
    ON threat_indicators(indicator_type);

    -- ============================================================
-- SEBI VERIFICATION DATABASES
-- ============================================================

-- Portfolio Managers
CREATE TABLE IF NOT EXISTS sebi_portfolio_managers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  registration_no VARCHAR(100) UNIQUE NOT NULL,
  contact_person TEXT,
  address TEXT,
  email TEXT,
  telephone TEXT,
  fax TEXT,
  city TEXT,
  state TEXT,
  pincode TEXT,

  correspondence_address TEXT,
  correspondence_email TEXT,
  correspondence_telephone TEXT,
  correspondence_fax TEXT,
  correspondence_city TEXT,
  correspondence_state TEXT,
  correspondence_pincode TEXT,

  validity_from TEXT,
  validity_to TEXT,
  country TEXT,

  source_file TEXT NOT NULL,
  imported_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sebi_pm_name
ON sebi_portfolio_managers(name);

CREATE INDEX IF NOT EXISTS idx_sebi_pm_registration
ON sebi_portfolio_managers(registration_no);


-- Investment Advisers
CREATE TABLE IF NOT EXISTS sebi_investment_advisers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  registration_no VARCHAR(100) UNIQUE NOT NULL,
  contact_person TEXT,
  address TEXT,
  email TEXT,
  telephone TEXT,
  fax TEXT,
  city TEXT,
  state TEXT,
  pincode TEXT,

  correspondence_address TEXT,
  correspondence_email TEXT,
  correspondence_telephone TEXT,
  correspondence_fax TEXT,
  correspondence_city TEXT,
  correspondence_state TEXT,
  correspondence_pincode TEXT,

  validity_from TEXT,
  validity_to TEXT,
  country TEXT,

  source_file TEXT NOT NULL,
  imported_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sebi_ia_name
ON sebi_investment_advisers(name);

CREATE INDEX IF NOT EXISTS idx_sebi_ia_registration
ON sebi_investment_advisers(registration_no);


-- Foreign Venture Capital Investors
CREATE TABLE IF NOT EXISTS sebi_fvcis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  registration_no VARCHAR(100) UNIQUE NOT NULL,
  contact_person TEXT,
  address TEXT,
  email TEXT,
  telephone TEXT,
  fax TEXT,
  city TEXT,
  state TEXT,
  pincode TEXT,

  correspondence_address TEXT,
  correspondence_email TEXT,
  correspondence_telephone TEXT,
  correspondence_fax TEXT,
  correspondence_city TEXT,
  correspondence_state TEXT,
  correspondence_pincode TEXT,

  validity_from TEXT,
  validity_to TEXT,
  country TEXT,

  source_file TEXT NOT NULL,
  imported_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sebi_fvci_name
ON sebi_fvcis(name);

CREATE INDEX IF NOT EXISTS idx_sebi_fvci_registration
ON sebi_fvcis(registration_no);


-- Research Analysts
CREATE TABLE IF NOT EXISTS sebi_research_analysts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  registration_no VARCHAR(100) UNIQUE NOT NULL,
  contact_person TEXT,
  address TEXT,
  email TEXT,
  telephone TEXT,
  fax TEXT,
  city TEXT,
  state TEXT,
  pincode TEXT,

  correspondence_address TEXT,
  correspondence_email TEXT,
  correspondence_telephone TEXT,
  correspondence_fax TEXT,
  correspondence_city TEXT,
  correspondence_state TEXT,
  correspondence_pincode TEXT,

  validity_from TEXT,
  validity_to TEXT,
  country TEXT,

  source_file TEXT NOT NULL,
  imported_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sebi_ra_name
ON sebi_research_analysts(name);

CREATE INDEX IF NOT EXISTS idx_sebi_ra_registration
ON sebi_research_analysts(registration_no);