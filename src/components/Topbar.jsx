import React from 'react';
import { Menu, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Topbar({ setMobileOpen }) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200/80 bg-[#FAF9F5]/85 px-6 backdrop-blur-md sm:px-10">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-[12px] p-2.5 text-slate-600 hover:bg-slate-200/50 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cream-100 border border-gold-500/25 text-navy-950 text-xs font-medium shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Official SEBI Database Connected</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/analyze')}
          className="flex items-center gap-2 px-5 py-2.5 rounded-[14px] bg-gradient-to-r from-navy-950 to-navy-900 text-white text-xs font-semibold tracking-wide hover:from-navy-900 hover:to-navy-800 shadow-sm border border-gold-500/30 transition-all hover:shadow-md active:scale-[0.98]"
        >
          <ShieldCheck className="h-4 w-4 text-gold-400" />
          <span>Verify New Content</span>
        </button>
      </div>
    </header>
  );
}
