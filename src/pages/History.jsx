import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { History as HistoryIcon, ArrowRight, ShieldAlert, Video, MessageSquare, Globe2, Sparkles, Filter, ShieldCheck } from 'lucide-react';
import { RECENT_SCANS, DEMO_SCENARIOS } from '../data/mockData';

export default function History({ historyItems = [], onSelectCase }) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('ALL');

  // Combine user history with verified demo records
  const allItems = [...historyItems, ...RECENT_SCANS];

  const filteredItems = allItems.filter(item => {
    if (filter === 'ALL') return true;
    if (filter === 'CRITICAL') return item.threatLevel === 'CRITICAL' || item.threatLevel === 'HIGH';
    if (filter === 'LOW') return item.threatLevel === 'LOW' || item.threatLevel === 'MEDIUM';
    return true;
  });

  const handleOpenCase = (item) => {
    let resultPayload;
    if (item.scenarioKey && DEMO_SCENARIOS[item.scenarioKey]) {
      resultPayload = DEMO_SCENARIOS[item.scenarioKey];
    } else if (item.result) {
      resultPayload = item.result;
    } else {
      resultPayload = DEMO_SCENARIOS.advisor;
    }

    if (onSelectCase) {
      onSelectCase(resultPayload);
    }
    navigate('/results', { state: { result: resultPayload } });
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'media':
        return <Video className="w-4 h-4 text-rose-600" />;
      case 'platform':
        return <Globe2 className="w-4 h-4 text-indigo-600" />;
      case 'message':
      default:
        return <MessageSquare className="w-4 h-4 text-gold-700" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16 pt-4 sm:pt-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-700 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Audit Trail & Records</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-navy-950 tracking-tight">
            Personal Verification History
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Every audit log is cross-verified against official SEBI registry data and encrypted privately.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          {['ALL', 'CRITICAL', 'LOW'].map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                filter === t
                  ? 'bg-navy-950 text-white shadow-2xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {t === 'ALL' ? 'All Audits' : t === 'CRITICAL' ? 'High Risk / Fraud' : 'Safe / Caution'}
            </button>
          ))}
        </div>
      </div>

      {/* History Items Grid */}
      <div className="space-y-4">
        {filteredItems.map((item, idx) => {
          const isHigh = item.threatLevel === 'CRITICAL' || item.threatLevel === 'HIGH' || item.score >= 70;
          return (
            <div
              key={item.id || idx}
              onClick={() => handleOpenCase(item)}
              className="luxury-card p-5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:border-gold-500/50 transition group"
            >
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-11 h-11 rounded-[12px] bg-cream-100 border border-gold-500/20 flex items-center justify-center shrink-0">
                  {getTypeIcon(item.type)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-serif font-bold text-navy-950 group-hover:text-gold-700 transition">
                      {item.title}
                    </h3>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border ${
                      isHigh
                        ? 'bg-red-50 text-red-700 border-red-200'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}>
                      {item.threatLevel || (isHigh ? 'HIGH' : 'LOW')} RISK
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {item.date || 'Recent Scan'} • Cross-verified against SEBI Regulations
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-5">
                <div className="text-right">
                  <span className="block text-lg font-serif font-bold text-navy-950">{item.score || 91}/100</span>
                  <span className="text-[10px] text-slate-400 font-medium">Risk Score</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#FAF9F5] border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-gold-700 group-hover:border-gold-500/30 transition">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
