import React, { useEffect, useState } from 'react';
import { SCAN_STAGES } from '../services/mockAnalysis';
import { CheckCircle2, Loader2, Shield, Activity, Cpu } from 'lucide-react';

export default function AnalysisProgress({ onComplete, scenarioTitle = 'Investment Content' }) {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [completedStages, setCompletedStages] = useState([]);
  const [overallPercent, setOverallPercent] = useState(0);

  useEffect(() => {
    let stageIdx = 0;
    let timer;

    const runStage = () => {
      if (stageIdx < SCAN_STAGES.length) {
        setCurrentStageIndex(stageIdx);
        const stage = SCAN_STAGES[stageIdx];
        
        timer = setTimeout(() => {
          setCompletedStages((prev) => [...prev, stage.id]);
          stageIdx++;
          setOverallPercent(Math.round((stageIdx / SCAN_STAGES.length) * 100));
          runStage();
        }, stage.duration);
      } else {
        // Complete! Slight pause then navigate
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 300);
      }
    };

    runStage();

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="bg-navy-900 border border-navy-700/80 rounded-xl p-8 shadow-2xl space-y-6">
        {/* Header with Radar Icon */}
        <div className="flex items-center justify-between pb-6 border-b border-navy-700/80">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-lg bg-cyan-950 border border-cyan-500/50 flex items-center justify-center text-cyan-400">
                <Cpu className="w-5 h-5 animate-spin" style={{ animationDuration: '4s' }} />
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100 uppercase tracking-wider font-mono">
                VERA Analysis Pipeline Active
              </h2>
              <p className="text-xs text-slate-400 truncate max-w-md mt-0.5">
                Scanning target: <span className="text-slate-200 font-mono">{scenarioTitle}</span>
              </p>
            </div>
          </div>
          <div className="text-right font-mono">
            <span className="text-2xl font-bold text-cyan-400 tabular-nums">{overallPercent}%</span>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">Processing</div>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="w-full bg-navy-950 rounded-full h-2 border border-navy-800 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-cyan-600 via-blue-500 to-indigo-500 h-full transition-all duration-300 rounded-full"
            style={{ width: `${overallPercent}%` }}
          />
        </div>

        {/* Stage-by-Stage Checklist */}
        <div className="space-y-3 pt-2">
          {SCAN_STAGES.map((stage, idx) => {
            const isCompleted = completedStages.includes(stage.id);
            const isCurrent = currentStageIndex === idx && !isCompleted;
            const isPending = !isCompleted && !isCurrent;

            return (
              <div 
                key={stage.id}
                className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                  isCompleted 
                    ? 'bg-navy-950/60 border-emerald-900/40 text-slate-300' 
                    : isCurrent 
                    ? 'bg-cyan-950/30 border-cyan-700/60 text-slate-100 shadow-sm'
                    : 'bg-navy-950/20 border-navy-800/40 text-slate-500 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : isCurrent ? (
                      <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-slate-600 flex items-center justify-center text-[10px] font-mono">
                        {stage.id}
                      </div>
                    )}
                  </div>
                  <span className={`text-xs font-mono ${isCurrent ? 'font-semibold text-cyan-300' : ''}`}>
                    {stage.label}
                  </span>
                </div>

                <div className="text-[11px] font-mono uppercase tracking-wider">
                  {isCompleted && <span className="text-emerald-400">PASSED</span>}
                  {isCurrent && <span className="text-cyan-400 animate-pulse">RUNNING...</span>}
                  {isPending && <span className="text-slate-600">QUEUED</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Forensic Feed Ticker */}
        <div className="bg-navy-950 border border-navy-800 rounded p-3 text-[11px] font-mono text-slate-400 flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-cyan-500 animate-pulse shrink-0" />
          <span className="truncate">
            {currentStageIndex === 0 && 'Parsing byte stream and decoding metadata headers...'}
            {currentStageIndex === 1 && 'Executing viseme temporal landmark analysis (60 fps frame buffer)...'}
            {currentStageIndex === 2 && 'Scoring linguistic predatory velocity against 14,000 scam vector patterns...'}
            {currentStageIndex === 3 && 'Querying live FINRA, SEC EDGAR, and FCA scam alert registries...'}
            {currentStageIndex >= 4 && 'Computing multi-modal threat synthesis and generating explainable findings...'}
          </span>
        </div>
      </div>
    </div>
  );
}
