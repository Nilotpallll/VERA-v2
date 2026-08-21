import React from 'react';
import { Menu, ShieldAlert, Scan, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

export default function Topbar({ setMobileOpen }) {
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-navy-950/90 border-b border-navy-700/80 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-2 rounded-md bg-navy-900 border border-navy-700 text-slate-300 hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400">
          <span className="text-slate-200 font-semibold">TERMINAL ACTIVE</span>
          <span>•</span>
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            DEFENSE SHIELD ENGAGED
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="primary"
          size="sm"
          icon={Scan}
          onClick={() => navigate('/analyze')}
        >
          New Scan
        </Button>
      </div>
    </header>
  );
}
