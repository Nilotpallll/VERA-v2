import React from 'react';
import { getRiskMeterBg, getRiskLevel } from '../utils/riskUtils';

export default function MeterBar({ 
  label, 
  score, 
  subtext,
  icon: Icon, 
  showValue = true,
  height = 'h-2.5',
  className = '' 
}) {
  const level = getRiskLevel(score);
  const meterBg = getRiskMeterBg(score);

  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-slate-300 font-medium">
          {Icon && <Icon className="w-3.5 h-3.5 text-slate-400" />}
          <span>{label}</span>
        </div>
        {showValue && (
          <div className="flex items-center gap-2">
            <span className="font-mono text-slate-400 text-[11px]">{level}</span>
            <span className="font-mono font-bold text-slate-100">{score}/100</span>
          </div>
        )}
      </div>
      
      {/* Track */}
      <div className={`w-full bg-navy-950 border border-navy-700/80 rounded-full overflow-hidden p-0.5 ${height}`}>
        <div 
          className={`h-full rounded-full transition-all duration-1000 ease-out ${meterBg}`}
          style={{ width: `${Math.min(Math.max(score, 0), 100)}%` }}
        />
      </div>

      {subtext && (
        <div className="flex justify-between items-center text-[11px] text-slate-400">
          <span>{subtext}</span>
        </div>
      )}
    </div>
  );
}
