import React from 'react';
import { ShieldCheck, AlertOctagon, ExternalLink, CheckCircle2, ArrowRight } from 'lucide-react';
import Badge from './Badge';

export default function RecommendationCard({ recommendations = [], threatLevel = 'CRITICAL' }) {
  const isHighRisk = threatLevel === 'CRITICAL' || threatLevel === 'HIGH';

  return (
    <div className={`rounded-lg border p-5 transition-all ${
      isHighRisk 
        ? 'bg-red-950/20 border-red-800/60 shadow-lg shadow-red-950/20' 
        : 'bg-navy-900 border-navy-700'
    }`}>
      <div className="flex items-center justify-between pb-3 border-b border-navy-700/80 mb-4">
        <div className="flex items-center gap-2.5">
          {isHighRisk ? (
            <AlertOctagon className="w-5 h-5 text-red-400" />
          ) : (
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          )}
          <h3 className="font-bold text-slate-100 text-sm tracking-wide uppercase">
            Recommended Action Plan
          </h3>
        </div>
        <Badge riskLevel={threatLevel} size="sm">
          {isHighRisk ? 'IMMEDIATE ATTENTION' : 'STANDARD PROTOCOL'}
        </Badge>
      </div>

      {/* Action Steps */}
      <div className="space-y-3">
        {recommendations.map((rec, index) => (
          <div 
            key={index}
            className="flex items-start gap-3 p-3 rounded-md bg-navy-950/60 border border-navy-800/90"
          >
            <div className="mt-0.5">
              {rec.priority === 'URGENT' ? (
                <div className="w-5 h-5 rounded-full bg-red-950 border border-red-500/60 flex items-center justify-center text-red-400 text-xs font-mono font-bold">
                  !
                </div>
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                <span className="font-semibold text-xs text-slate-200 tracking-wide">
                  {rec.action}
                </span>
                <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                  rec.priority === 'URGENT' 
                    ? 'bg-red-900/60 text-red-300 border border-red-700/50' 
                    : rec.priority === 'RECOMMENDED'
                    ? 'bg-amber-900/60 text-amber-300 border border-amber-700/50'
                    : 'bg-navy-800 text-slate-300 border border-navy-700'
                }`}>
                  {rec.priority}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {rec.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Official Registry Verification Portal Links */}
      <div className="mt-4 pt-3 border-t border-navy-800/80">
        <div className="text-[11px] font-mono text-slate-400 mb-2 flex items-center gap-1">
          <span>VERIFY DIRECTLY ON REGULATED DIRECTORIES:</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <a
            href="https://brokercheck.finra.org"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2 rounded bg-navy-900 hover:bg-navy-800 border border-navy-700 text-xs text-slate-300 transition-colors"
          >
            <span>FINRA BrokerCheck</span>
            <ExternalLink className="w-3 h-3 text-slate-500" />
          </a>
          <a
            href="https://www.fca.org.uk/scamsmart"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2 rounded bg-navy-900 hover:bg-navy-800 border border-navy-700 text-xs text-slate-300 transition-colors"
          >
            <span>FCA ScamSmart</span>
            <ExternalLink className="w-3 h-3 text-slate-500" />
          </a>
          <a
            href="https://reportfraud.ftc.gov"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2 rounded bg-navy-900 hover:bg-navy-800 border border-navy-700 text-xs text-slate-300 transition-colors"
          >
            <span>FTC Fraud Report</span>
            <ExternalLink className="w-3 h-3 text-slate-500" />
          </a>
        </div>
      </div>
    </div>
  );
}
