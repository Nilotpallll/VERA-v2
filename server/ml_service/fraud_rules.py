import re
from typing import List, Dict, Any

# SEBI REGULATORY PATTERNS
SEBI_PATTERNS = {
    "IA": re.compile(r'\bINA\d{9}\b', re.IGNORECASE),
    "RA": re.compile(r'\bINH\d{9}\b', re.IGNORECASE),
    "PM": re.compile(r'\bINP\d{9}\b', re.IGNORECASE),
    "GENERIC": re.compile(r'\b(INA|INH|INP|INZ|INF|INM)\d{8,9}\b', re.IGNORECASE)
}

GUARANTEED_PROMISES = re.compile(
    r'\b(guaranteed|100% risk[- ]free|sure[- ]shot|fixed return|double your money|no loss|capital protection guaranteed)\b',
    re.IGNORECASE
)

URGENCY_PATTERNS = re.compile(
    r'\b(urgent|only \d+ slots?|hurry|today only|last chance|instant profit|act now)\b',
    re.IGNORECASE
)

UPI_REGEX = re.compile(r'[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}')


def check_regex_patterns(text: str) -> Dict[str, Any]:
    """
    Checks the text against deterministic fraud and regulatory regex patterns.
    """
    findings = []
    
    # 1. Check for Guaranteed Returns (Direct SEBI Violation)
    guarantee_matches = GUARANTEED_PROMISES.findall(text)
    if guarantee_matches:
        findings.append({
            "category": "Regulatory Violation",
            "severity": "CRITICAL",
            "title": "Unlawful Guaranteed Return Promise",
            "description": "SEBI strictly prohibits promising guaranteed profits or 'risk-free' returns on securities.",
            "evidence_snippet": f"Detected phrases: {', '.join(set(guarantee_matches))}",
            "score_contribution": 45.0
        })
        
    # 2. Check for Urgency / High-Pressure Manipulation
    urgency_matches = URGENCY_PATTERNS.findall(text)
    if urgency_matches:
        findings.append({
            "category": "Psychological Manipulation",
            "severity": "HIGH",
            "title": "Artificial Urgency & Slot Scarcity",
            "description": "High-pressure tactics designed to bypass critical diligence and prompt impulsive wire transfers.",
            "evidence_snippet": f"Detected phrases: {', '.join(set(urgency_matches))}",
            "score_contribution": 20.0
        })
        
    # 3. Check for Direct Personal UPI Collection
    upi_matches = UPI_REGEX.findall(text)
    if upi_matches:
        findings.append({
            "category": "Payment Routing Risk",
            "severity": "HIGH",
            "title": "Unregulated Direct UPI Payment Handle",
            "description": f"Payments directed to personal UPI handles rather than SEBI-regulated escrow/broker accounts.",
            "evidence_snippet": f"Handles: {', '.join(upi_matches)}",
            "score_contribution": 25.0
        })
        
    # 4. Check SEBI Registration Claim
    sebi_match = SEBI_PATTERNS["GENERIC"].search(text)
    if sebi_match:
        reg_no = sebi_match.group(0)
        findings.append({
            "category": "SEBI Credentials",
            "severity": "LOW",
            "title": "SEBI Registration Number Cited",
            "description": f"Registration number {reg_no} detected.",
            "evidence_snippet": reg_no,
            "score_contribution": 0.0
        })
    else:
        if "tips" in text.lower() or "advisor" in text.lower() or "call" in text.lower():
            findings.append({
                "category": "Unregistered Advisory",
                "severity": "HIGH",
                "title": "Investment Advice Without SEBI Registration",
                "description": "Offering paid or solicited investment tips without a valid SEBI RA (INH) or IA (INA) registration number violates Section 12(1) of the SEBI Act.",
                "evidence_snippet": None,
                "score_contribution": 25.0
            })
            
    return {
        "has_violations": len([f for f in findings if f["severity"] in ("CRITICAL", "HIGH")]) > 0,
        "findings": findings
    }
