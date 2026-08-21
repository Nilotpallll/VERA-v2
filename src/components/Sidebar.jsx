import React from 'react';
import { NavLink } from 'react-router-dom';
import { History, LayoutDashboard, Scan, Shield } from 'lucide-react';

const links = [{ to: '/', label: 'Overview', icon: LayoutDashboard, end: true }, { to: '/analyze', label: 'Analyze', icon: Scan }, { to: '/history', label: 'History', icon: History }];

export default function Sidebar({ mobileOpen = false, setMobileOpen = () => {} }) {
  return <>{mobileOpen && <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-40 bg-black/60 lg:hidden" />}<aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/10 bg-[#0b0d12] px-4 py-6 transition-transform duration-200 lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}><NavLink to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-3 text-lg font-semibold tracking-[0.18em] text-white"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-300 text-[#0b0d12]"><Shield className="h-4 w-4" /></span>VERA</NavLink><p className="mt-3 px-3 text-xs leading-5 text-slate-500">Evidence-led fraud screening.</p><nav className="mt-10 space-y-1">{links.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setMobileOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${isActive ? 'bg-white/10 text-white' : 'text-slate-500 hover:bg-white/5 hover:text-slate-200'}`}><Icon className="h-4 w-4" />{label}</NavLink>)}</nav><p className="mt-auto px-3 text-xs leading-5 text-slate-600">A screening tool, not financial advice.</p></aside></>;
}
