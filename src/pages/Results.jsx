import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, RefreshCw, Download, Share2, FileText, Check, AlertTriangle, Cpu, HelpCircle, Layers, CheckCircle2 } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';
import RiskGauge from '../components/RiskGauge';
import MeterBar from '../components/MeterBar';
import FindingCard from '../components/FindingCard';
import RecommendationCard from '../components/RecommendationCard';
import { DEMO_SCENARIOS } from '../data/mockData';
import { getRiskBadgeClasses, getRiskLevel, getRiskColor, getRiskTitle, getHedgedVerdict } from '../utils/riskUtils';

export default function Results({ currentResult }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [exported, setExported] = useState(false);

  // Retrieve analysis data from router state or fallback to default advisor demo
  const analysis = location.state?.result || currentResult || DEMO_SCENARIOS.advisor;
  const { title, scores, threatLevel, summary, findings, recommendations, type, inputData } = analysis;

  const handleShare = () => {
    const text = `VERA Early-Warning Fraud Report\nTarget: ${title}\nScore: ${scores.overall}/100 (${threatLevel} RISK)\nSummary: ${summary}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(analysis, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `VERA_Report_${analysis.id || 'scan'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setExported(true);
    setTimeout(() => setExported(false), 2500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-navy-800">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            icon={ArrowLeft}
            onClick={() => navigate('/analyze')}
          >
            Back to Analyzer
          </Button>
          <div className="hidden sm:block text-xs font-mono text-slate-500">
            CASE ID: <span className="text-slate-300">{analysis.id || 'VERA-SCAN-99182'}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            icon={copied ? Check : Share2}
            onClick={handleShare}
          >
            {copied ? 'Copied Summary' : 'Share Case'}
          </Button>
          <Button
            variant="secondary"
            size="sm"
            icon={Download}
            onClick={handleExportJSON}
          >
            {exported ? 'Report Downloaded' : 'Export JSON'}
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={RefreshCw}
            onClick={() => navigate('/analyze')}
          >
            Analyze Another
          </Button>
        </div>
      </div>

      {/* Hero Threat Banner */}
      <div className="bg-navy-900 border border-navy-700 rounded-xl overflow-hidden shadow-2xl">
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Animated Radial Risk Gauge */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-navy-700/80 pb-6 lg:pb-0 lg:pr-8">
            <RiskGauge score={scores.overall} confidence={scores.confidence || 98.4} size={280} />
          </div>

          {/* Right Column: Case Overview & Hedged Verdict */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge riskLevel={threatLevel} size="md">
                  {threatLevel} RISK LEVEL
                </Badge>
                <Badge variant="cyan" size="sm">
                  {type?.toUpperCase() || 'MULTI-MODAL'} SCAN
                </Badge>
                <span className="text-xs font-mono text-slate-400">
                  Timestamp: {new Date().toLocaleTimeString()}
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-mono tracking-tight">
                {title}
              </h1>
            </div>

            {/* Hedged Verdict Box */}
            <div className="bg-navy-950/80 border border-navy-800 rounded-lg p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-300">
                <ShieldAlert className="w-4 h-4 text-red-400" />
                <span>EXPLAINABLE THREAT SYNTHESIS:</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {summary}
              </p>
            </div>

            {/* 3 Pillar Category Score Meters */}
            <div className="space-y-3 pt-1">
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider flex justify-between">
                <span>Category Risk Attribution</span>
                <span>Weighted Metrics</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-navy-950/60 border border-navy-800 rounded-lg p-3">
                  <MeterBar 
                    label="Communication" 
                    score={scores.communication} 
                    subtext="NLP & Impersonation"
                  />
                </div>
                <div className="bg-navy-950/60 border border-navy-800 rounded-lg p-3">
                  <MeterBar 
                    label="Deepfake / Media" 
                    score={scores.deepfake} 
                    subtext="Biometrics & Audio"
                  />
                </div>
                <div className="bg-navy-950/60 border border-navy-800 rounded-lg p-3">
                  <MeterBar 
                    label="Platform Risk" 
                    score={scores.platform} 
                    subtext="Domain & Registry"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Findings & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Why VERA Flagged This (Evidence Finding Cards) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <h2 className="text-base font-bold text-slate-100 font-mono uppercase tracking-wider">
                Why VERA Flagged This ({findings.length} Evidence Signals)
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-400">Forensic Extraction</span>
          </div>

          <div className="space-y-3">
            {findings.map((finding) => (
              <FindingCard key={finding.id} finding={finding} />
            ))}
          </div>
        </div>

        {/* Right Column: Recommendations & Forensic Breakdown */}
        <div className="lg:col-span-5 space-y-6">
          {/* Action Plan */}
          <RecommendationCard 
            recommendations={recommendations} 
            threatLevel={threatLevel} 
          />

          {/* Forensic Signal Weight Breakdown */}
          <Card 
            title="Signal Weights & Risk Vector Distribution"
            badge={<Badge variant="slate" size="sm">Algorithmic Breakdown</Badge>}
          >
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-400">Impersonation Likelihood</span>
                  <span className="text-slate-200 font-bold">
                    {scores.communication > 80 ? '94%' : `${Math.round(scores.communication * 0.9)}%`}
                  </span>
                </div>
                <div className="w-full bg-navy-950 h-2 rounded-full border border-navy-800 overflow-hidden">
                  <div 
                    className="bg-red-500 h-full rounded-full transition-all duration-700" 
                    style={{ width: `${scores.communication}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-400">Predatory Yield Guarantee Velocity</span>
                  <span className="text-slate-200 font-bold">
                    {scores.communication > 80 ? '91%' : `${Math.round(scores.communication * 0.85)}%`}
                  </span>
                </div>
                <div className="w-full bg-navy-950 h-2 rounded-full border border-navy-800 overflow-hidden">
                  <div 
                    className="bg-red-500 h-full rounded-full transition-all duration-700" 
                    style={{ width: `${Math.max(scores.communication - 5, 20)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-400">Channel / Host Anonymity</span>
                  <span className="text-slate-200 font-bold">
                    {scores.platform > 60 ? '82%' : `${Math.round(scores.platform * 0.9)}%`}
                  </span>
                </div>
                <div className="w-full bg-navy-950 h-2 rounded-full border border-navy-800 overflow-hidden">
                  <div 
                    className="bg-amber-500 h-full rounded-full transition-all duration-700" 
                    style={{ width: `${scores.platform}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-400">Biometric & Synthetic Media Markers</span>
                  <span className="text-slate-200 font-bold">{scores.deepfake}%</span>
                </div>
                <div className="w-full bg-navy-950 h-2 rounded-full border border-navy-800 overflow-hidden">
                  <div 
                    className="bg-purple-500 h-full rounded-full transition-all duration-700" 
                    style={{ width: `${scores.deepfake}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Legal Disclaimer */}
      <div className="p-4 rounded-lg bg-navy-950 border border-navy-800 text-center">
        <p className="text-xs text-slate-500 font-sans">
          <strong>VERA Disclaimer:</strong> This automated risk index is generated through deterministic heuristic pattern matching. It does not constitute formal legal or financial advice. Report potential fraud directly to regulatory agencies.
        </p>
      </div>
    </div>
  );
}
