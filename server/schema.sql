-- ============================================================
-- VERA DATABASE SCHEMA
-- Supabase PostgreSQL (Full Deployment & Production Specification)
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- 1. CHECKS TABLE (REALTIME & RLS ENABLED)
-- ============================================================

CREATE TABLE IF NOT EXISTS checks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID DEFAULT NULL,
    check_type VARCHAR(20) NOT NULL CHECK (check_type IN ('TEXT', 'IMAGE', 'VIDEO', 'PLATFORM')),
    verdict VARCHAR(20) NOT NULL CHECK (verdict IN ('LEGITIMATE', 'SUSPICIOUS', 'FRAUD')),
    risk_score NUMERIC(5,2) NOT NULL DEFAULT 0,
    confidence NUMERIC(5,2) NOT NULL DEFAULT 95.0,
    
    -- Inputs
    raw_content TEXT,
    media_url TEXT,
    claimed_entity TEXT,
    
    -- Component scores
    communication_score NUMERIC(5,2) DEFAULT 0,
    deepfake_score NUMERIC(5,2) DEFAULT 0,
    platform_score NUMERIC(5,2) DEFAULT 0,
    
    -- Regulatory & Explainability findings
    sebi_registered_match BOOLEAN DEFAULT false,
    sebi_debarred_match BOOLEAN DEFAULT false,
    sebi_registration_no VARCHAR(50),
    sebi_status_summary TEXT,
    
    findings JSONB NOT NULL DEFAULT '[]'::jsonb,
    grad_cam_heatmap_url TEXT,
    recommendations JSONB NOT NULL DEFAULT '[]'::jsonb,
    metadata JSONB DEFAULT '{}'::jsonb,
    
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for lightning queries
CREATE INDEX IF NOT EXISTS idx_checks_user_id ON checks(user_id);
CREATE INDEX IF NOT EXISTS idx_checks_created_at ON checks(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_checks_verdict ON checks(verdict);

-- Enable Row Level Security (RLS)
ALTER TABLE checks ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to manage their own private checks
CREATE POLICY "Users can read own checks"
    ON checks FOR SELECT
    USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can insert checks"
    ON checks FOR INSERT
    WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

-- Enable Supabase Realtime for instant frontend history updates
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_publication_tables 
        WHERE pubname = 'supabase_realtime' AND tablename = 'checks'
    ) THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE checks;
    END IF;
EXCEPTION WHEN OTHERS THEN
    NULL;
END $$;


-- ============================================================
-- 2. LIVE VERA ANALYSES & RISK FINDINGS (COMPATIBILITY VIEW)
-- ============================================================

CREATE TABLE IF NOT EXISTS analyses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    analysis_type VARCHAR(20) NOT NULL CHECK (analysis_type IN ('MESSAGE', 'MEDIA', 'PLATFORM')),
    input_text TEXT,
    input_url TEXT,
    file_name VARCHAR(255),
    deepfake_score NUMERIC(5,2) DEFAULT 0,
    communication_score NUMERIC(5,2) DEFAULT 0,
    platform_score NUMERIC(5,2) DEFAULT 0,
    overall_score NUMERIC(5,2) NOT NULL DEFAULT 0,
    risk_level VARCHAR(10) NOT NULL CHECK (risk_level IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
    status VARCHAR(20) NOT NULL DEFAULT 'COMPLETED',
    analysis_provider VARCHAR(255) NOT NULL DEFAULT 'MVP_RULE_ENGINE',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE analyses ALTER COLUMN analysis_provider TYPE VARCHAR(255);

CREATE TABLE IF NOT EXISTS risk_findings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    analysis_id UUID NOT NULL REFERENCES analyses(id) ON DELETE CASCADE,
    category VARCHAR(50) NOT NULL,
    severity VARCHAR(10) NOT NULL CHECK (severity IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    reason_code VARCHAR(100),
    score_contribution NUMERIC(5,2) NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE risk_findings ADD COLUMN IF NOT EXISTS reason_code VARCHAR(100);


-- ============================================================
-- 3. SEBI OFFICIAL REGISTRY & DEBARRED ENTITIES TABLES
-- ============================================================

-- A. SEBI Investment Advisers (INA)
CREATE TABLE IF NOT EXISTS sebi_investment_advisers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    registration_no VARCHAR(50) NOT NULL UNIQUE,
    contact_person TEXT,
    address TEXT,
    email TEXT,
    telephone TEXT,
    fax TEXT,
    city TEXT,
    state TEXT,
    pincode VARCHAR(20),
    correspondence_address TEXT,
    correspondence_email TEXT,
    correspondence_telephone TEXT,
    correspondence_fax TEXT,
    correspondence_city TEXT,
    correspondence_state TEXT,
    correspondence_pincode VARCHAR(20),
    validity_from TEXT,
    validity_to TEXT,
    country TEXT,
    source_file TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- B. SEBI Research Analysts (INH)
CREATE TABLE IF NOT EXISTS sebi_research_analysts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    registration_no VARCHAR(50) NOT NULL UNIQUE,
    contact_person TEXT,
    address TEXT,
    email TEXT,
    telephone TEXT,
    fax TEXT,
    city TEXT,
    state TEXT,
    pincode VARCHAR(20),
    correspondence_address TEXT,
    correspondence_email TEXT,
    correspondence_telephone TEXT,
    correspondence_fax TEXT,
    correspondence_city TEXT,
    correspondence_state TEXT,
    correspondence_pincode VARCHAR(20),
    validity_from TEXT,
    validity_to TEXT,
    country TEXT,
    source_file TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- C. SEBI Portfolio Managers (INP)
CREATE TABLE IF NOT EXISTS sebi_portfolio_managers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    registration_no VARCHAR(50) NOT NULL UNIQUE,
    contact_person TEXT,
    address TEXT,
    email TEXT,
    telephone TEXT,
    fax TEXT,
    city TEXT,
    state TEXT,
    pincode VARCHAR(20),
    correspondence_address TEXT,
    correspondence_email TEXT,
    correspondence_telephone TEXT,
    correspondence_fax TEXT,
    correspondence_city TEXT,
    correspondence_state TEXT,
    correspondence_pincode VARCHAR(20),
    validity_from TEXT,
    validity_to TEXT,
    country TEXT,
    source_file TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- D. SEBI Foreign Venture Capital Investors (IN/FVCI)
CREATE TABLE IF NOT EXISTS sebi_fvcis (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    registration_no VARCHAR(50) NOT NULL UNIQUE,
    contact_person TEXT,
    address TEXT,
    email TEXT,
    telephone TEXT,
    fax TEXT,
    city TEXT,
    state TEXT,
    pincode VARCHAR(20),
    correspondence_address TEXT,
    correspondence_email TEXT,
    correspondence_telephone TEXT,
    correspondence_fax TEXT,
    correspondence_city TEXT,
    correspondence_state TEXT,
    correspondence_pincode VARCHAR(20),
    validity_from TEXT,
    validity_to TEXT,
    country TEXT,
    source_file TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- E. SEBI Debarred / Banned Entities List
CREATE TABLE IF NOT EXISTS sebi_debarred_entities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_name TEXT NOT NULL,
    pan_or_id VARCHAR(50),
    order_date DATE,
    period_of_debarment TEXT,
    order_details TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes on SEBI registries for fast auto-complete & lookup
CREATE INDEX IF NOT EXISTS idx_sebi_ia_reg ON sebi_investment_advisers(registration_no);
CREATE INDEX IF NOT EXISTS idx_sebi_ia_name ON sebi_investment_advisers(name);
CREATE INDEX IF NOT EXISTS idx_sebi_ra_reg ON sebi_research_analysts(registration_no);
CREATE INDEX IF NOT EXISTS idx_sebi_ra_name ON sebi_research_analysts(name);
CREATE INDEX IF NOT EXISTS idx_sebi_pm_reg ON sebi_portfolio_managers(registration_no);
CREATE INDEX IF NOT EXISTS idx_sebi_pm_name ON sebi_portfolio_managers(name);
CREATE INDEX IF NOT EXISTS idx_sebi_fvci_reg ON sebi_fvcis(registration_no);
CREATE INDEX IF NOT EXISTS idx_sebi_debarred_name ON sebi_debarred_entities(entity_name);

-- ============================================================
-- 4. SUPABASE STORAGE BUCKET SPECIFICATION
-- ============================================================
-- In Supabase dashboard or migrations:
-- INSERT INTO storage.buckets (id, name, public) VALUES ('vera-media', 'vera-media', true)
-- ON CONFLICT (id) DO NOTHING;