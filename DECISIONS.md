# VERA Architecture & Engineering Decisions Log

- 2026-08-21: Project initiated with React + Vite + Tailwind CSS + Lucide React for 2-day hackathon timeline.
- 2026-08-21: Selected Bloomberg Terminal × Cybersecurity command center dark theme (#06090F navy background, #1E293B borders, tabular numeric fonts, Green/Amber/Red semantic risk colors).
- 2026-08-21: Standardized 5 reusable UI primitives (Card, Badge, MeterBar, Button, RiskGauge) for visual consistency.
- 2026-08-21: Built in-memory deterministic mock AI analysis engine with 3 reference scenarios (Fake Financial Advisor 91, Suspicious Investment Video 87, Suspicious Trading Platform 82) and custom input fallback heuristics.
- 2026-08-21: Implemented 5-stage animated scanning checklist in `AnalysisProgress.jsx` (~2.4s duration) with smooth auto-transition to Results.
- 2026-08-21: Designed high-impact Results screen featuring animated count-up SVG RiskGauge, 3 category pillar meters, evidence finding cards with forensic signal quotes, actionable recommendation plan, and exportable JSON/case summary.
- 2026-08-21: Created zero-dependency self-contained `standalone.html` fallback for instant offline / browser resilience alongside full standard Vite + React project.
- 2026-08-21: Hedged all fraud terminology ("Potential Fraud Detected", "High-Risk Indicators Detected", "Verification Recommended") and included legal disclaimer.
