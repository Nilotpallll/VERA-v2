/**
 * VERA Mock Dataset & Preset Demo Scenarios
 * Deterministic scenarios designed for rock-solid live hackathon demonstrations.
 */

export const DEMO_SCENARIOS = {
  advisor: {
    id: 'demo-advisor',
    type: 'message',
    title: 'Fake Financial Advisor (Vanguard Impersonation)',
    shortDesc: 'Advisor impersonation, guaranteed 35% weekly returns, artificial urgency, unverified Telegram handle.',
    inputData: {
      messageText: `Hello! I am Sarah Jenkins, Senior Managing Director at Vanguard Asset Management. We have opened an exclusive VIP Institutional Bitcoin & AI Arbitrage liquidity pool offering a GUARANTEED 35% weekly return with ZERO drawdown risk. 

You must transfer your initial deposit of $500 USDT to our designated custody liquidity contract via Telegram @VanguardVIP_Support within the next 45 minutes to lock in your allocation. 

Do not contact public branch support as this is a private institutional tranche. Wire details and deposit instructions: https://vanguard-institutional-wealth.top/deposit`,
      sender: 'Sarah Jenkins (Telegram @VanguardVIP_Support)',
      platformName: 'Telegram / WhatsApp DM',
      targetUrl: 'https://vanguard-institutional-wealth.top/deposit'
    },
    scores: {
      overall: 91,
      deepfake: 20,
      communication: 94,
      platform: 71,
      confidence: 98.4
    },
    threatLevel: 'CRITICAL',
    summary: 'High-risk impersonation and predatory solicitation detected. Message contains synthetic authority claims, guaranteed return promises, and unregulated off-platform deposit redirection.',
    findings: [
      {
        id: 'f-1',
        title: 'Institutional Impersonation',
        category: 'Communication',
        severity: 'CRITICAL',
        description: 'Claims affiliation with Vanguard Asset Management. Official Vanguard representatives never solicit funds via direct messaging or unverified Telegram handles.',
        evidence: 'Claimed entity: "Vanguard Asset Management" via unofficial channel "@VanguardVIP_Support"',
        tags: ['Identity Theft', 'Brand Spoofing', 'Unregistered Rep']
      },
      {
        id: 'f-2',
        title: 'Guaranteed Unrealistic Return Signal',
        category: 'Communication',
        severity: 'CRITICAL',
        description: 'Promised "guaranteed 35% weekly return with ZERO drawdown risk". Legitimate financial instruments cannot legally promise guaranteed high yields without market risk.',
        evidence: 'Extracted phrase: "GUARANTEED 35% weekly return with ZERO drawdown risk"',
        tags: ['Ponzi Pattern', 'False Assurance', 'FINRA Violation']
      },
      {
        id: 'f-3',
        title: 'Artificial Urgency & Secrecy Mandate',
        category: 'Communication',
        severity: 'HIGH',
        description: 'Enforces a 45-minute countdown and explicitly instructs victim not to contact public branch support — standard isolation tactic in advance-fee fraud.',
        evidence: 'Extracted phrase: "within the next 45 minutes... Do not contact public branch support"',
        tags: ['Psychological Pressure', 'Isolation Tactic']
      },
      {
        id: 'f-4',
        title: 'Suspicious Offshore Top-Level Domain',
        category: 'Platform',
        severity: 'HIGH',
        description: 'Provided URL uses a newly registered `.top` domain (registered 14 days ago in an offshore privacy proxy), mimicking legitimate corporate branding.',
        evidence: 'Domain mismatch: "vanguard-institutional-wealth.top" (Legitimate: vanguard.com)',
        tags: ['Typosquatting', 'Phishing Domain', 'Whois Privacy']
      }
    ],
    recommendations: [
      {
        action: 'DO NOT TRANSFER FUNDS',
        priority: 'URGENT',
        detail: 'Halt all transactions. Do not send cryptocurrency, wire transfers, or gift cards.'
      },
      {
        action: 'Verify via Official Channels',
        priority: 'RECOMMENDED',
        detail: 'Look up Vanguard directly via official website (vanguard.com) and verify advisor credentials on SEC BrokerCheck / FINRA.'
      },
      {
        action: 'Report Impersonation',
        priority: 'ACTIONABLE',
        detail: 'Submit a fraud report to the FTC (reportfraud.ftc.gov) and report the Telegram user handle.'
      }
    ]
  },

  video: {
    id: 'demo-video',
    type: 'media',
    title: 'Suspicious Investment Video (Deepfake Executive)',
    shortDesc: 'Potential deepfake face-swap, synthetic voice clone, investment solicitation, and identity mismatch.',
    inputData: {
      fileName: 'elon_musk_quantum_ai_trading_announcement.mp4',
      fileSize: '14.2 MB',
      duration: '0:48',
      claimedPerson: 'Elon Musk (Tesla / X CEO)',
      platformMentioned: 'Quantum AI Trading Automated Bot'
    },
    scores: {
      overall: 87,
      deepfake: 91,
      communication: 74,
      platform: 68,
      confidence: 96.8
    },
    threatLevel: 'CRITICAL',
    summary: 'High-probability synthetic media detected. Facial biometric analysis indicates temporal eye-blink anomalies, phoneme-viseme lip desynchronization, and generative voice cloning artifacts.',
    findings: [
      {
        id: 'f-v1',
        title: 'Synthetic Facial Lip-Sync Artifacts',
        category: 'Deepfake',
        severity: 'CRITICAL',
        description: 'Temporal analysis revealed micro-jitter and mouth boundary blurring during high-frequency speech phonemes. Viseme alignment score is only 22%.',
        evidence: 'Facial bounding box delta > 18.4px; abnormal edge interpolation around mandibular region.',
        tags: ['Wav2Lip Artifact', 'Deepfake GAN', 'Biometric Anomaly']
      },
      {
        id: 'f-v2',
        title: 'Neural Audio Voice Clone Synthesis',
        category: 'Deepfake',
        severity: 'CRITICAL',
        description: 'Acoustic spectral analysis shows absence of natural room reverberation and artificial harmonic clipping consistent with diffusion-based TTS voice cloning.',
        evidence: 'Spectral centroid variance: 0.04 (natural human speech typical: 0.18-0.35)',
        tags: ['Voice Clone', 'Acoustic Jitter', 'Synthetic Audio']
      },
      {
        id: 'f-v3',
        title: 'Pre-Packaged Scam Narrative Pattern',
        category: 'Communication',
        severity: 'HIGH',
        description: 'Video script follows known "Quantum Trading Bot" template promising passive daily yields of $3,000 with guaranteed algorithmic trading.',
        evidence: 'Transcript excerpt: "I am personally funding this quantum algorithm to allow ordinary citizens to earn $3,000 daily."',
        tags: ['Scam Script', 'Celebrity Bait']
      },
      {
        id: 'f-v4',
        title: 'Unverified Entity & Phantom Platform',
        category: 'Platform',
        severity: 'MEDIUM',
        description: 'The platform named in the video has no registration with SEC, CFTC, FCA, or ASIC regulatory registries.',
        evidence: 'Query: "Quantum AI Automated Trading Pool" - 0 regulatory filings found.',
        tags: ['Unregulated Entity', 'Ghost Platform']
      }
    ],
    recommendations: [
      {
        action: 'Treat Media as Synthetic / Fake',
        priority: 'URGENT',
        detail: 'The video exhibits severe deepfake signatures. The real individual did not endorse this financial scheme.'
      },
      {
        action: 'Verify Public Statements',
        priority: 'RECOMMENDED',
        detail: 'Check official verified public feeds or company press rooms for any genuine corporate announcements.'
      },
      {
        action: 'Flag & Report Deepfake Abuse',
        priority: 'ACTIONABLE',
        detail: 'Report the video link to the hosting platform as algorithmic deepfake financial impersonation.'
      }
    ]
  },

  platform: {
    id: 'demo-platform',
    type: 'platform',
    title: 'Suspicious Trading Platform (Apex Yield Portal)',
    shortDesc: 'Domain mismatch, unverified offshore entity, regulatory warning list match, hidden withdrawal fees.',
    inputData: {
      url: 'https://apex-yield-wealth-portal.top',
      claimedName: 'Apex Yield Global Markets LLC',
      registrationNumber: 'UK-CR-99201948 (Falsified)',
      depositMethod: 'Tether (USDT TRC-20) Only'
    },
    scores: {
      overall: 82,
      deepfake: 0,
      communication: 63,
      platform: 88,
      confidence: 94.2
    },
    threatLevel: 'CRITICAL',
    summary: 'High-risk infrastructure and regulatory red flags detected. Platform uses fabricated corporate registration credentials, anonymized offshore hosting, and non-reversible crypto-only deposits.',
    findings: [
      {
        id: 'f-p1',
        title: 'Fictitious Regulatory License Number',
        category: 'Platform',
        severity: 'CRITICAL',
        description: 'Claimed Companies House / FCA registration number "UK-CR-99201948" does not exist in UK Companies House or FCA Financial Services Register.',
        evidence: 'FCA Registry cross-check: 0 matches found for entity "Apex Yield Global Markets".',
        tags: ['License Forgery', 'Unlicensed Broker', 'FCA Warning']
      },
      {
        id: 'f-p2',
        title: 'Domain Age & Infrastructure Masking',
        category: 'Platform',
        severity: 'CRITICAL',
        description: 'Domain registered 12 days ago via privacy proxy in Panama. IP address is hosted on bulletproof hosting provider known for disposable scam landing pages.',
        evidence: 'Domain Creation Date: 12 days ago | Nameserver: Cloudflare / Offshore Host',
        tags: ['Disposable Domain', 'Whois Shield', 'Bulletproof Host']
      },
      {
        id: 'f-p3',
        title: 'Exclusively Irreversible Deposit Channels',
        category: 'Platform',
        severity: 'HIGH',
        description: 'Platform only accepts direct cryptocurrency transfers (USDT TRC20) with no support for regulated credit cards or bank transfers with chargeback protection.',
        evidence: 'Deposit options enabled: Tether (USDT), Bitcoin (BTC). Fiat rails disabled.',
        tags: ['Irreversible Asset', 'No Chargeback', 'Asset Drainer']
      },
      {
        id: 'f-p4',
        title: 'Plagiarized Terms & Conditions',
        category: 'Communication',
        severity: 'MEDIUM',
        description: 'Site legal documentation contains verbatim text scraped from a defunct scam broker with company name placeholders unfilled.',
        evidence: 'Found placeholder text: "insert_company_name_here operates under jurisdiction of..."',
        tags: ['Template Scam', 'Plagiarized Legal']
      }
    ],
    recommendations: [
      {
        action: 'DO NOT DEPOSIT CRYPTOCURRENCY',
        priority: 'URGENT',
        detail: 'Deposits sent to this platform are routed directly to private unhosted wallets with zero withdrawal recourse.'
      },
      {
        action: 'Cross-Check Official Warning Lists',
        priority: 'RECOMMENDED',
        detail: 'Search the FCA Warning List (fca.org.uk/scams) and IOSCO Investor Alerts for clone firm warnings.'
      },
      {
        action: 'Block Domain on Browser / DNS',
        priority: 'ACTIONABLE',
        detail: 'Report domain to Google Safe Browsing and Netcraft malicious domain databases.'
      }
    ]
  }
};

export const RECENT_SCANS = [
  {
    id: 'scan-101',
    title: 'Sarah Jenkins / Vanguard Impersonation',
    type: 'message',
    date: 'Just now',
    score: 91,
    threatLevel: 'CRITICAL',
    scenarioKey: 'advisor'
  },
  {
    id: 'scan-102',
    title: 'Elon Musk Quantum AI Video Clip',
    type: 'media',
    date: '12 mins ago',
    score: 87,
    threatLevel: 'CRITICAL',
    scenarioKey: 'video'
  },
  {
    id: 'scan-103',
    title: 'Apex Yield Wealth Portal URL',
    type: 'platform',
    date: '45 mins ago',
    score: 82,
    threatLevel: 'CRITICAL',
    scenarioKey: 'platform'
  },
  {
    id: 'scan-104',
    title: 'Fidelity Brokerage Quarterly Statement PDF',
    type: 'media',
    date: '2 hours ago',
    score: 12,
    threatLevel: 'LOW',
    scenarioKey: null
  },
  {
    id: 'scan-105',
    title: 'Interactive Brokers Account Update SMS',
    type: 'message',
    date: '5 hours ago',
    score: 34,
    threatLevel: 'MEDIUM',
    scenarioKey: null
  }
];
