import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { History as HistoryIcon, ArrowRight, ShieldAlert, Video, MessageSquare, Globe2, Filter, Scan } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { RECENT_SCANS, DEMO_SCENARIOS } from '../data/mockData';

export default function History({ historyItems = [], onSelectCase }) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('ALL');

  // Combine user history with baseline demo scans
  const allItems = [...historyItems, ...RECENT_SCANS];

  const filteredItems = allItems.filter(item => {
    if (filter === 'ALL') return true;
    if (filter === 'CRITICAL') return item.threatLevel === 'CRITICAL';
    if (filter === 'HIGH') return item.threatLevel === 'HIGH';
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
        return <Video className="w-4 h-4 text-purple-400" />;
      case 'platform':
        return <Globe2 className="w-4 h-4 text-blue-400" />;
      case 'message':
      default:
        return <MessageSquare className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-navy-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-mono tracking-tight flex items-center gap-2.5">
            <span>AUDIT LOG & SCAN HISTORY</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Historical registry of analyzed media, communications, and platforms.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          icon={Scan}
          onClick={() => navigate('/analyze')}
        >
          New Analysis
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 font-mono text-xs">
        <span className="text-slate-500 mr-2 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> Filter:
        </span>
        {['ALL', 'CRITICAL', 'HIGH', 'LOW'].map((lvl) => (
          <button
            key={lvl}
            onClick={() => setFilter(lvl)}
            className={`px-3 py-1.5 rounded-md border transition-all ${
              filter === lvl
                ? 'bg-cyan-950/80 text-cyan-300 border-cyan-700/80 font-bold'
                : 'bg-navy-900 text-slate-400 border-navy-700 hover:text-slate-200'
            }`}
          >
            {lvl === 'ALL' ? 'All Records' : `${lvl} Threat`}
          </button>
        ))}
      </div>

      {/* History Items List */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="bg-navy-900 border border-navy-800 rounded-xl p-8 text-center text-slate-400 text-xs">
            No records found for this filter.
          </div>
        ) : (
          filteredItems.map((item, idx) => (
            <div
              key={item.id || idx}
              onClick={() => handleOpenCase(item)}
              className="bg-navy-900 border border-navy-700/80 hover:border-navy-500 rounded-lg p-4 transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-navy-950 border border-navy-800 flex items-center justify-center shrink-0 group-hover:border-cyan-500/40 transition-colors">
                  {getTypeIcon(item.type)}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-semibold text-slate-100 text-sm tracking-wide group-hover:text-cyan-300 transition-colors truncate">
                      {item.title}
                    </h4>
                    <Badge riskLevel={item.threatLevel} size="sm">
                      {item.threatLevel}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400 mt-1">
                    <span>Type: {item.type?.toUpperCase()}</span>
                    <span>•</span>
                    <span>Scanned: {item.date || 'Recent'}</span>
                  </div>
                </div>
              </div>

              {/* Right Score & Action */}
              <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto border-t sm:border-t-0 border-navy-800 pt-3 sm:pt-0">
                <div className="text-right">
                  <div className="text-lg font-bold font-mono text-slate-100 tabular-nums">
                    {item.score}/100
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">
                    Risk Index
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  icon={ArrowRight}
                  onClick={(e) => { e.stopPropagation(); handleOpenCase(item); }}
                >
                  View Case
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
