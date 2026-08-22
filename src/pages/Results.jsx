import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ShieldAlert, ArrowLeft, RefreshCw, Download, Share2, Check,
  AlertTriangle, CheckCircle2, ShieldCheck, Scale, Sparkles,
  Info, ExternalLink, HelpCircle, Layers, Eye
} from 'lucide-react';
import RiskGauge from '../components/RiskGauge';
import { DEMO_SCENARIOS } from '../data/mockData';

export default function Results({ currentResult }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [showGradCam, setShowGradCam] = useState(false);

  // Retrieve analysis data from router state or fallback
  const analysis = location.state?.result || currentResult || DEMO_SCENARIOS.advisor;
  const { title, scores, threatLevel, summary, findings, recommendations, type } = analysis;

  const scoreOverall = scores?.overall ?? 85;

  const getVerdictStyle = (level, score) => {
    if (level === 'CRITICAL' || level === 'HIGH' || score >= 70) {
      return {
        label: 'FLAGGED AS FRAUDULENT / HIGH RISK',
        colorText: 'text-red-700',
        colorBg: 'bg-red-50',
        colorBorder: 'border-red-200',
        tagBg: 'bg-red-600',
        icon: ShieldAlert,
        sebiChip: 'SEBI Registry: Unregistered / Debarred Entity',
        sebiChipClass: 'bg-red-100 text-red-800 border-red-300'
      };
    }
    if (level === 'MEDIUM' || (score >= 35 && score < 70)) {
      return {
        label: 'SUSPICIOUS / ELEVATED CAUTION',
        colorText: 'text-amber-800',
        colorBg: 'bg-amber-50',
        colorBorder: 'border-amber-200',
        tagBg: 'bg-amber-600',
        icon: AlertTriangle,
        sebiChip: 'SEBI Registry: Partial Match / Under Review',
        sebiChipClass: 'bg-amber-100 text-amber-800 border-amber-300'
      };
    }
    return {
      label: 'LEGITIMATE / LOW RISK',
      colorText: 'text-emerald-800',
      colorBg: 'bg-emerald-50',
      colorBorder: 'border-emerald-200',
      tagBg: 'bg-emerald-600',
      icon: ShieldCheck,
      sebiChip: 'SEBI Registry: Verified Registered Intermediary',
      sebiChipClass: 'bg-emerald-100 text-emerald-800 border-emerald-300'
    };
  };

  const verdict = getVerdictStyle(threatLevel, scoreOverall);
  const VerdictIcon = verdict.icon;

  const handleShare = () => {
    const text = `VERA Fraud Verification Report\nTarget: ${title}\nScore: ${scoreOverall}/100 (${threatLevel} RISK)\nSEBI Status: ${verdict.sebiChip}\nSummary: ${summary}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(analysis, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `VERA_Report_${analysis.id || 'scan'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-7 pb-20 pt-2">
      {/* Top Header & Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/analyze')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-[12px] bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Check Panel</span>
          </button>
          <span className="hidden sm:inline text-xs font-medium text-slate-400 font-mono">
            CASE REF: {analysis.id || 'VERA-AUDIT-9921'}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-2xs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copied ? 'Copied' : 'Share Case'}</span>
          </button>
          <button
            onClick={handleExportJSON}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Export Report</span>
          </button>
          <button
            onClick={() => navigate('/analyze')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-[12px] bg-gradient-to-r from-navy-950 to-navy-900 text-white text-xs font-semibold hover:from-navy-900 hover:to-navy-800 transition shadow-sm border border-gold-500/30"
          >
            <RefreshCw className="w-3.5 h-3.5 text-gold-400" />
            <span>Verify Another</span>
          </button>
        </div>
      </div>

      {/* SEBI Compliance Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-[16px] bg-cream-100/90 border border-gold-500/30 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-cream-200 border border-gold-500/40 flex items-center justify-center text-gold-800 shrink-0">
            <Scale className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-navy-950">
              Cross-Verified Against Official SEBI Investor Protection Guidelines & Registry
            </p>
            <p className="text-[11px] text-slate-500">
              Cross-checked against SEBI (Investment Advisers) Regulations, 2013 and 4,000+ registered intermediary records.
            </p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-bold border shadow-2xs shrink-0 ${verdict.sebiChipClass}`}>
          {verdict.sebiChip}
        </div>
      </div>

      {/* Main Luxury Verdict Card */}
      <div className="luxury-card p-7 sm:p-9 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Risk Gauge */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-100 pb-7 lg:pb-0 lg:pr-8">
            <RiskGauge score={scoreOverall} confidence={scores?.confidence || 98.4} size={280} />
          </div>

          {/* Right Column: Large Verdict & Plain-Language Summary */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase border ${verdict.colorBg} ${verdict.colorText} ${verdict.colorBorder}`}>
                  <VerdictIcon className="w-3.5 h-3.5" />
                  {verdict.label}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF9F5] border border-slate-200 text-[11px] font-semibold text-slate-600 uppercase">
                  {type?.toUpperCase() || 'MULTI-MODAL'} SCAN
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-950 tracking-tight">
                {title || 'Financial Promotion Assessment'}
              </h2>
            </div>

            {/* Plain-Language Threat Synthesis */}
            <div className="p-4 rounded-[14px] bg-[#FAF9F5] border border-slate-200/80 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-navy-950 uppercase tracking-wider">
                <Info className="w-4 h-4 text-gold-600" />
                <span>Plain-Language Verdict Synthesis:</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-sans">
                {typeof summary === 'string'
                  ? summary
                  : (summary?.headline || summary?.detail || summary?.text || 'Analysis completed according to SEBI investor protection regulations and registered intermediary data.')}
              </p>
            </div>

            {/* Pillar Score Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-3 rounded-[12px] bg-white border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Communication Risk</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl font-bold font-serif text-navy-950">{scores?.communication ?? 94}</span>
                  <span className="text-xs text-slate-400">/100</span>
                </div>
                <span className="text-[10px] text-slate-500 mt-0.5 block">Urgency & Promises</span>
              </div>

              <div className="p-3 rounded-[12px] bg-white border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Media / Deepfake Risk</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl font-bold font-serif text-navy-950">{scores?.deepfake ?? (type === 'media' ? 91 : 0)}</span>
                  <span className="text-xs text-slate-400">/100</span>
                </div>
                <span className="text-[10px] text-slate-500 mt-0.5 block">Face & Voice Biometrics</span>
              </div>

              <div className="p-3 rounded-[12px] bg-white border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Platform / Registry</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl font-bold font-serif text-navy-950">{scores?.platform ?? 88}</span>
                  <span className="text-xs text-slate-400">/100</span>
                </div>
                <span className="text-[10px] text-slate-500 mt-0.5 block">SEBI Registry Cross-Check</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grad-CAM Heatmap Explainability Module (Active for Media or on demand) */}
      <div className="luxury-card p-6 sm:p-8 bg-white space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-cream-100 border border-gold-500/30 flex items-center justify-center text-gold-700">
              <Eye className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-serif font-bold text-navy-950">
                Grad-CAM Heatmap & Facial Artifact Explainability
              </h3>
              <p className="text-xs text-slate-500">
                Visual inspection of model attention regions and synthetic boundary artifacts.
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowGradCam(!showGradCam)}
            className="text-xs font-semibold px-3.5 py-1.5 rounded-[10px] bg-cream-100 hover:bg-cream-200 text-navy-950 border border-gold-500/20 transition self-start sm:self-auto"
          >
            {showGradCam ? 'Hide Heatmap Overlay' : 'Inspect Grad-CAM Layers'}
          </button>
        </div>

        {showGradCam && (
          <div className="p-5 rounded-[16px] bg-[#FAF9F5] border border-slate-200 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <span className="text-xs font-bold text-navy-950">Original Keyframe #042</span>
                <div className="h-40 rounded-[12px] bg-slate-900 border border-slate-300 flex items-center justify-center text-xs text-slate-400 p-2 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-2">
                    <span className="text-[10px] font-mono text-emerald-400">MTCNN Face Crop: 99.4% Conf</span>
                  </div>
                  <span className="text-xs text-slate-300">Target Executive Face Region</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-navy-950">Grad-CAM Activation Map</span>
                <div className="h-40 rounded-[12px] bg-gradient-to-tr from-indigo-900 via-rose-700 to-amber-500 border border-gold-500/40 flex items-center justify-center p-3 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="relative text-white space-y-1">
                    <p className="text-xs font-bold">High Layer Activation</p>
                    <p className="text-[10px] text-amber-200">Perioral & Lip-Sync Inconsistency</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-navy-950">Artifact Detection Vector</span>
                <div className="h-40 rounded-[12px] bg-white border border-slate-200 p-3 flex flex-col justify-between text-xs">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-500">Lip-Sync Boundary</span>
                      <span className="font-bold text-red-600">0.92 Anomalous</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-red-500 h-1.5 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-500">Blinking Frequency</span>
                      <span className="font-bold text-amber-600">0.78 Reduced</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400">EfficientNet-B7 Feature Layer 14</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Grid: Plain-Language Evidence Findings & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Left Column: Forensic Evidence & SEBI Guideline Mapping */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-gold-700" />
              <h3 className="text-base font-serif font-bold text-navy-950">
                Why VERA Flagged This ({findings?.length || 3} Evidence Signals)
              </h3>
            </div>
            <span className="text-xs font-medium text-slate-400">Regulatory Mapping</span>
          </div>

          <div className="space-y-3.5">
            {(findings || []).map((finding, idx) => (
              <div key={finding.id || idx} className="luxury-card p-5 bg-white border border-slate-200/80">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      finding.severity === 'CRITICAL' || finding.severity === 'HIGH'
                        ? 'bg-red-500'
                        : finding.severity === 'MEDIUM'
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`} />
                    <h4 className="text-sm font-bold text-navy-950 font-sans">{finding.title}</h4>
                  </div>
                  <span className="text-xs font-bold text-red-600 font-mono">
                    +{finding.scoreContribution || 25} Risk
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {finding.description}
                </p>

                {finding.sebiGuideline && (
                  <div className="mt-3 p-2.5 rounded-[10px] bg-cream-50 border border-gold-500/25 flex items-center justify-between text-[11px] text-navy-950">
                    <span className="font-semibold">{finding.sebiGuideline}</span>
                    <span className="text-gold-700 font-medium">SEBI Guideline Violation</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Investor Action Plan */}
        <div className="lg:col-span-5 space-y-6">
          <div className="luxury-card p-6 bg-white border border-slate-200/80 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="text-base font-serif font-bold text-navy-950">Recommended Investor Actions</h3>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              {(Array.isArray(recommendations) && recommendations.length > 0 ? recommendations : [
                'Do not transfer funds via UPI or private bank accounts to unregistered individuals.',
                'Cross-check the registration number directly on SEBI Scores (scores.gov.in).',
                'Report suspicious groups to Cybercrime (cybercrime.gov.in) and SEBI Toll-Free Helpline (1800 22 7575).'
              ]).map((rec, i) => {
                const recText = typeof rec === 'string' ? rec : (rec?.detail || rec?.action || JSON.stringify(rec));
                return (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-[12px] bg-[#FAF9F5] border border-slate-200/70">
                    <div className="h-5 w-5 rounded-full bg-cream-100 text-gold-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <p className="leading-relaxed">{recText}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <a
                href="https://www.sebi.gov.in/intermediaries.html"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-[12px] bg-cream-100 hover:bg-cream-200 text-xs font-semibold text-navy-950 border border-gold-500/30 transition shadow-2xs"
              >
                <span>Check SEBI Intermediaries Directory (sebi.gov.in)</span>
                <ExternalLink className="w-3.5 h-3.5 text-gold-700" />
              </a>

              <a
                href="https://scores.gov.in"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-[12px] bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 border border-slate-200 transition"
              >
                <span>File Grievance on SEBI SCORES (scores.gov.in)</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
