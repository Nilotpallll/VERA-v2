import React, { useEffect, useState } from 'react';
import { ShieldAlert, ShieldCheck, AlertTriangle, Sparkles } from 'lucide-react';

export default function RiskGauge({ score = 91, confidence = 98.4, size = 260 }) {
  const [displayScore, setDisplayScore] = useState(0);
  const targetScore = Math.min(Math.max(score, 0), 100);

  const getVerdict = (s) => {
    if (s >= 70) return { label: 'HIGH RISK / FRAUD', color: '#DC2626', bg: '#FEF2F2', border: '#FECACA', icon: ShieldAlert };
    if (s >= 35) return { label: 'SUSPICIOUS SIGNAL', color: '#D97706', bg: '#FFFBEB', border: '#FDE68A', icon: AlertTriangle };
    return { label: 'LEGITIMATE / LOW RISK', color: '#059669', bg: '#ECFDF5', border: '#A7F3D0', icon: ShieldCheck };
  };

  const verdict = getVerdict(targetScore);
  const StatusIcon = verdict.icon;

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (targetScore - start) * easeOut);
      setDisplayScore(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [targetScore]);

  const strokeWidth = 12;
  const radius = 88;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * (displayScore / 100));

  return (
    <div className="flex flex-col items-center justify-center p-5 bg-white rounded-[20px] border border-slate-200/80 shadow-luxury">
      {/* Verdict Pill */}
      <div className="mb-3">
        <span
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase border shadow-sm"
          style={{ backgroundColor: verdict.bg, color: verdict.color, borderColor: verdict.border }}
        >
          <StatusIcon className="w-4 h-4" />
          {verdict.label}
        </span>
      </div>

      {/* SVG Radial Arc */}
      <div className="relative flex items-center justify-center" style={{ width: size, height: size * 0.62 }}>
        <svg viewBox="0 0 220 125" className="w-full h-full overflow-visible">
          {/* Defs for Gradient */}
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>

          {/* Background Track */}
          <path
            d="M 22 110 A 88 88 0 0 1 198 110"
            fill="none"
            stroke="#F1F5F9"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Value Arc */}
          <path
            d="M 22 110 A 88 88 0 0 1 198 110"
            fill="none"
            stroke={verdict.color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: 'stroke 0.4s ease, stroke-dashoffset 0.1s linear'
            }}
          />
        </svg>

        {/* Center Score */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-center text-center">
          <div className="flex items-baseline justify-center gap-1">
            <span
              className="text-5xl font-serif font-bold tracking-tight tabular-nums leading-none"
              style={{ color: verdict.color }}
            >
              {displayScore}
            </span>
            <span className="text-sm font-medium text-slate-400 font-mono">/100</span>
          </div>
          <span className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase mt-1">
            SEBI Risk Index
          </span>
        </div>
      </div>

      {/* Threshold Legend */}
      <div className="w-full max-w-[220px] flex justify-between text-[10px] font-medium text-slate-400 mt-2 px-1">
        <span className="text-emerald-700 font-semibold">0-34 Safe</span>
        <span className="text-amber-700 font-semibold">35-69 Caution</span>
        <span className="text-red-700 font-semibold">70-100 High Risk</span>
      </div>

      {/* Model Confidence Pill */}
      <div className="mt-4 flex items-center gap-2 text-xs text-slate-600 bg-[#FAF9F5] px-3.5 py-1.5 rounded-full border border-slate-200/80">
        <Sparkles className="w-3.5 h-3.5 text-gold-600" />
        <span>Confidence: <strong className="text-navy-950 font-semibold">{confidence}%</strong></span>
      </div>
    </div>
  );
}
