import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShieldCheck, History, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/analyze', label: 'Verify Content', icon: ShieldCheck },
  { to: '/history', label: 'Audit History', icon: History },
  { to: '/how-it-works', label: 'SEBI Compliance Engine', icon: BookOpen }
];

export default function Sidebar({ mobileOpen = false, setMobileOpen = () => {} }) {
  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200/80 bg-[#FAF9F5] px-5 py-7 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <NavLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 px-2 text-xl font-bold tracking-tight text-navy-950 group"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-gradient-to-br from-navy-900 to-navy-800 text-gold-300 shadow-sm border border-gold-500/20 group-hover:border-gold-500/40 transition">
            <Sparkles className="h-5 w-5 text-gold-400" />
          </div>
          <div>
            <span className="font-serif text-2xl tracking-tight text-navy-950 font-bold">VERA</span>
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-gold-600">SEBI-Aligned AI</span>
          </div>
        </NavLink>

        {/* Verification Guarantee Badge */}
        <div className="mt-6 mx-1 p-3 rounded-[16px] bg-cream-100/90 border border-gold-500/20 shadow-sm">
          <div className="flex items-center gap-2 text-navy-900 text-xs font-semibold">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>SEBI Registry Active</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
            Cross-verifies against 4,000+ SEBI registered entities in real time.
          </p>
        </div>

        {/* Navigation */}
        <nav className="mt-8 space-y-1.5 flex-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-[14px] px-3.5 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-white text-navy-950 shadow-sm border border-slate-200/80 font-semibold text-gold-700'
                    : 'text-slate-600 hover:bg-slate-200/40 hover:text-navy-950'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-gold-600" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer Disclaimer */}
        <div className="mt-auto pt-4 border-t border-slate-200/70">
          <p className="px-2 text-[11px] leading-relaxed text-slate-400">
            Designed for retail investor protection under SEBI Investor Guidelines.
          </p>
        </div>
      </aside>
    </>
  );
}
