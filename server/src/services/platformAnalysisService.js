'use strict';
/**
 * services/platformAnalysisService.js
 *
 * Deterministic URL/domain analysis for suspicious investment platforms.
 *
 * REPLACE THIS FILE when a threat-intelligence or ML service is ready.
 * Public interface:  analyzePlatform(url, claimedCompany) → { platformScore, findings }
 */

const { URL } = require('url');

// ── Suspicious keyword lists ─────────────────────────────────────────────────

const SUSPICIOUS_KEYWORDS = [
  'profit', 'investment', 'invest', 'trading', 'forex', 'crypto',
  'earn', 'returns', 'bonus', 'doubling', 'secure', 'guaranteed',
  'official', 'certified', 'licensed', 'sebi', 'rbi',
];

const SUSPICIOUS_TLDS = [
  '.xyz', '.club', '.online', '.site', '.info', '.biz', '.top',
  '.win', '.loan', '.trade', '.work', '.click', '.buzz',
];

const TRUSTED_TLDS = ['.gov.in', '.sebi.gov.in', '.rbi.org.in'];

// ── Helpers ──────────────────────────────────────────────────────────────────

function safeParseUrl(rawUrl) {
  try {
    if (!/^https?:\/\//i.test(rawUrl)) rawUrl = 'https://' + rawUrl;
    return new URL(rawUrl);
  } catch {
    return null;
  }
}

/**
 * Extract the registered domain (hostname without www.).
 */
function extractDomain(hostname) {
  return hostname.replace(/^www\./, '');
}

// ── Signal checks ─────────────────────────────────────────────────────────────

function checkSuspiciousKeywords(domain, pathname) {
  const combined = (domain + pathname).toLowerCase();
  const hits = SUSPICIOUS_KEYWORDS.filter((kw) => combined.includes(kw));
  if (hits.length >= 2) {
    return {
      reasonCode:        'PLATFORM_KEYWORD_CLUSTER',
      category:          'PLATFORM',
      severity:          'HIGH',
      title:             'Multiple investment-related keywords in URL',
      description:       `The URL contains several keywords (${hits.slice(0, 4).join(', ')}) commonly used in fraudulent investment websites.`,
      scoreContribution: 20,
    };
  }
  if (hits.length === 1) {
    return {
      reasonCode:        'PLATFORM_KEYWORD_SINGLE',
      category:          'PLATFORM',
      severity:          'MEDIUM',
      title:             'Investment-related keyword in URL',
      description:       `The URL contains the keyword "${hits[0]}" often associated with investment platforms.`,
      scoreContribution: 10,
    };
  }
  return null;
}

function checkSuspiciousTLD(hostname) {
  const lower = hostname.toLowerCase();
  if (TRUSTED_TLDS.some((t) => lower.endsWith(t))) return null; // safe
  const hit = SUSPICIOUS_TLDS.find((t) => lower.endsWith(t));
  if (hit) {
    return {
      reasonCode:        'PLATFORM_SUSPICIOUS_TLD',
      category:          'PLATFORM',
      severity:          'HIGH',
      title:             `Suspicious top-level domain: ${hit}`,
      description:       `The domain uses the "${hit}" TLD which is frequently associated with fraudulent websites.`,
      scoreContribution: 22,
    };
  }
  return null;
}

function checkExcessiveHyphens(domain) {
  const hyphens = (domain.match(/-/g) || []).length;
  if (hyphens >= 3) {
    return {
      reasonCode:        'PLATFORM_EXCESSIVE_HYPHENS',
      category:          'PLATFORM',
      severity:          'MEDIUM',
      title:             'Excessive hyphens in domain name',
      description:       `The domain contains ${hyphens} hyphens, a pattern often used to mimic legitimate brand names.`,
      scoreContribution: 15,
    };
  }
  if (hyphens === 2) {
    return {
      reasonCode:        'PLATFORM_MULTIPLE_HYPHENS',
      category:          'PLATFORM',
      severity:          'LOW',
      title:             'Multiple hyphens in domain name',
      description:       'The domain contains multiple hyphens, which may indicate an attempt to mimic a legitimate domain.',
      scoreContribution: 8,
    };
  }
  return null;
}

function checkDomainLength(domain) {
  // Strip TLD for length measurement
  const bare = domain.replace(/\.[^.]+$/, '');
  if (bare.length > 25) {
    return {
      reasonCode:        'PLATFORM_LONG_DOMAIN',
      category:          'PLATFORM',
      severity:          'MEDIUM',
      title:             'Unusually long domain name',
      description:       'Very long domain names are sometimes used to make fraudulent sites appear more official.',
      scoreContribution: 10,
    };
  }
  return null;
}

function checkCompanyMismatch(domain, claimedCompany) {
  if (!claimedCompany) return null;

  // Build a normalised slug from the claimed company name
  const companySlug = claimedCompany
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

  const domainLower = domain.toLowerCase().replace(/[^a-z0-9]/g, '');

  // If the domain contains at least half the company slug it's probably OK
  const minLen = Math.max(4, Math.floor(companySlug.length * 0.5));
  const overlap = companySlug.slice(0, minLen);

  if (!domainLower.includes(overlap)) {
    return {
      reasonCode:        'PLATFORM_COMPANY_MISMATCH',
      category:          'PLATFORM',
      severity:          'HIGH',
      title:             'Company name / domain mismatch',
      description:       `The claimed company "${claimedCompany}" does not appear to match the submitted domain. This may indicate a spoofed or impersonating website.`,
      scoreContribution: 25,
    };
  }
  return null;
}

function checkNumericSubdomain(hostname) {
  // e.g.  123456.profit-invest.xyz
  if (/^\d+\./.test(hostname)) {
    return {
      reasonCode:        'PLATFORM_NUMERIC_SUBDOMAIN',
      category:          'PLATFORM',
      severity:          'MEDIUM',
      title:             'Numeric subdomain detected',
      description:       'A purely numeric subdomain is an unusual pattern often seen in auto-generated fraudulent infrastructure.',
      scoreContribution: 12,
    };
  }
  return null;
}

// ── Main service function ─────────────────────────────────────────────────────

/**
 * Analyse a URL/domain for suspicious investment platform characteristics.
 *
 * REPLACE with threat-intelligence / ML service when available.
 *
 * @param {string} url             Raw URL string
 * @param {string} [claimedCompany]  Company name the URL claims to represent
 * @returns {{ platformScore: number, findings: object[] }}
 */
function analyzePlatform(url, claimedCompany) {
  const parsed = safeParseUrl(url);
  if (!parsed) {
    return {
      platformScore: 0,
      findings: [{
        category:          'PLATFORM',
        severity:          'LOW',
        title:             'URL could not be parsed',
        description:       'The submitted URL could not be parsed. Ensure it is a valid web address.',
        scoreContribution: 0,
      }],
    };
  }

  const hostname = parsed.hostname;
  const domain   = extractDomain(hostname);

  const checks = [
    checkSuspiciousKeywords(domain, parsed.pathname),
    checkSuspiciousTLD(hostname),
    checkExcessiveHyphens(domain),
    checkDomainLength(domain),
    checkCompanyMismatch(domain, claimedCompany),
    checkNumericSubdomain(hostname),
  ];

  const findings = checks.filter(Boolean);

  const rawScore = findings.reduce((acc, f) => acc + f.scoreContribution, 0);
  const platformScore = Math.min(100, rawScore);

  return { platformScore, findings };
}

module.exports = { analyzePlatform };
