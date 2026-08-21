import React from 'react';
import { NavLink } from 'react-router-dom';
import { Shield, ShieldAlert, Scan, History, HelpCircle, LayoutDashboard, Terminal, Activity } from 'lucide-react';

export default function Sidebar({ mobileOpen = false, setMobileOpen = () => {} }) {
  const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { to: '/analyze', label: 'Analyze Content', icon: Scan },
    { to: '/how-it-works', label: 'How It Works', icon: HelpCircle },
    { to: '/history', label: 'History & Scans', icon: History },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-navy-950 border-r border-navy-700/80 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Brand Header */}
        <div className="h-16 border-b border-navy-700/80 flex items-center px-6 gap-3">
          <div className="w-8 h-8 rounded bg-cyan-950 border border-cyan-500/60 flex items-center justify-center text-cyan-400 font-bold font-mono">
            <Shield className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold tracking-widest text-slate-100 text-lg font-mono">VERA</span>
              <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-800/60 px-1.5 py-0.2 rounded font-mono font-bold">
                AI v2.4
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-mono tracking-tight -mt-0.5">
              Fraud Early Warning System
            </p>
          </div>
        </div>

        {/* System Status Ticker */}
        <div className="px-5 py-3 border-b border-navy-800/80 bg-navy-900/40">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-slate-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              ENGINE ONLINE
            </span>
            <span className="text-cyan-400 font-semibold">MOCK v1.0</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.exact}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-md text-xs font-mono font-medium transition-all ${
                    isActive
                      ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-800/60 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-navy-900/70 border border-transparent'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Live Threat Counter Badge in Footer */}
        <div className="p-4 border-t border-navy-800/80 space-y-3">
          <div className="bg-navy-900 border border-navy-800 rounded p-3 text-xs space-y-1.5">
            <div className="flex items-center justify-between text-slate-400 font-mono text-[11px]">
              <span>THREAT RADAR</span>
              <Activity className="w-3 h-3 text-red-400" />
            </div>
            <div className="text-lg font-bold font-mono text-slate-200">
              1,429 <span className="text-[10px] text-slate-500 font-normal">Indexed Signatures</span>
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              Updated: Live Feed Active
            </div>
          </div>

          <div className="text-[10px] text-slate-500 font-mono leading-tight px-1">
            "Before You Invest, Let VERA Test."
          </div>
        </div>
      </aside>
    </>
  );
}
