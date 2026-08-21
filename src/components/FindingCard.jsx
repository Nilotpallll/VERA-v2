import React from 'react';
import { getRiskBadgeClasses } from '../utils/riskUtils';
import { AlertCircle, AlertTriangle, Info, FileCode2, ShieldAlert, Sparkles } from 'lucide-react';
import Badge from './Badge';

export default function FindingCard({ finding }) {
  const { title, category, severity, description, evidence, tags } = finding;

  const getSeverityIcon = () => {
    switch (severity) {
      case 'CRITICAL':
        return <ShieldAlert className="w-4 h-4 text-red-400" />;
      case 'HIGH':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'MEDIUM':
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case 'LOW':
      default:
        return <Info className="w-4 h-4 text-emerald-400" />;
    }
  };

  const getCategoryBadgeVariant = () => {
    switch (category) {
      case 'Deepfake':
        return 'purple';
      case 'Communication':
        return 'cyan';
      case 'Platform':
        return 'blue';
      default:
        return 'slate';
    }
  };

  return (
    <div className="bg-navy-900 border border-navy-700/90 hover:border-navy-600 rounded-lg p-4 transition-all duration-150 space-y-3">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {getSeverityIcon()}
          <h4 className="font-semibold text-slate-100 text-sm tracking-wide">{title}</h4>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={getCategoryBadgeVariant()} size="sm">
            {category}
          </Badge>
          <Badge riskLevel={severity} size="sm">
            {severity}
          </Badge>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-slate-300 leading-relaxed">
        {description}
      </p>

      {/* Extracted Evidence Block */}
      {evidence && (
        <div className="bg-navy-950/90 border border-navy-800 rounded p-2.5 font-mono text-[11px] text-slate-300 flex items-start gap-2">
          <FileCode2 className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
          <div className="overflow-x-auto break-all">
            <span className="text-slate-500 mr-1.5 font-semibold">SIGNAL:</span>
            <span className="text-amber-200/90">{evidence}</span>
          </div>
        </div>
      )}

      {/* Forensic Signal Tags */}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {tags.map((tag, idx) => (
            <span 
              key={idx} 
              className="text-[10px] font-mono bg-navy-800/80 text-slate-400 border border-navy-700 px-2 py-0.5 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
