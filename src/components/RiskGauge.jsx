import React, { useEffect, useState } from 'react';
import { getRiskLevel, getRiskColor, getRiskBadgeClasses } from '../utils/riskUtils';
import { ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';

export default function RiskGauge({ score = 91, confidence = 98.4, size = 260 }) {
  const [displayScore, setDisplayScore] = useState(0);
  const targetScore = Math.min(Math.max(score, 0), 100);
  const riskLevel = getRiskLevel(targetScore);
  const riskColor = getRiskColor(targetScore);

  // Animated Count-Up on Mount or Score Change
  useEffect(() => {
    let start = 0;
    const duration = 1200; // 1.2s
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (targetScore - start) * easeOut);
      setDisplayScore(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [targetScore]);

  // Semicircle geometry calculations
  const strokeWidth = 14;
  const radius = 90;
  const circumference = Math.PI * radius; // Half-circle circumference
  const strokeDashoffset = circumference - (circumference * (displayScore / 100));

  const StatusIcon = targetScore >= 60 ? ShieldAlert : targetScore >= 35 ? AlertTriangle : ShieldCheck;

  return (
    <div className="flex flex-col items-center justify-center p-4">
      {/* Top Threat Indicator Tag */}
      <div className="mb-2">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono font-bold tracking-widest border ${getRiskBadgeClasses(riskLevel)}`}>
          <StatusIcon className="w-3.5 h-3.5" />
          {riskLevel} RISK DETECTED
        </span>
      </div>

      {/* SVG Semicircle Radial Meter */}
      <div className="relative flex items-center justify-center" style={{ width: size, height: size * 0.65 }}>
        <svg 
          viewBox="0 0 220 130" 
          className="w-full h-full overflow-visible"
        >
          {/* Background Arc */}
          <path
            d="M 20 115 A 90 90 0 0 1 200 115"
            fill="none"
            stroke="#1E293B"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Tick marks / Grid markers */}
          <path
            d="M 20 115 A 90 90 0 0 1 200 115"
            fill="none"
            stroke="#0B0F19"
            strokeWidth={strokeWidth}
            strokeDasharray="2 12"
            className="opacity-40"
          />

          {/* Value Arc */}
          <path
            d="M 20 115 A 90 90 0 0 1 200 115"
            fill="none"
            stroke={riskColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: 'stroke 0.4s ease, stroke-dashoffset 0.1s linear'
            }}
          />
        </svg>

        {/* Center Tabular Score Display */}
        <div className="absolute inset-x-0 bottom-1 flex flex-col items-center justify-center text-center">
          <div className="flex items-baseline justify-center gap-1">
            <span 
              className="text-5xl font-extrabold tracking-tight font-mono tabular-nums leading-none"
              style={{ color: riskColor }}
            >
              {displayScore}
            </span>
            <span className="text-sm font-mono text-slate-500 font-bold">/100</span>
          </div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mt-1">
            Fraud Risk Index
          </span>
        </div>
      </div>

      {/* Threshold Scale Indicator */}
      <div className="w-full max-w-[240px] flex justify-between text-[10px] font-mono text-slate-500 mt-2 px-1">
        <span>0 LOW</span>
        <span>35 MED</span>
        <span>60 HIGH</span>
        <span className="text-red-400 font-semibold">80+ CRIT</span>
      </div>

      {/* Confidence Pill */}
      <div className="mt-3 flex items-center gap-2 text-xs font-mono text-slate-400 bg-navy-950/80 px-3 py-1 rounded-full border border-navy-800">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        <span>Model Confidence: <strong className="text-slate-200">{confidence}%</strong></span>
      </div>
    </div>
  );
}
