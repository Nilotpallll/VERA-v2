import React from 'react';
import { Menu, Scan } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

export default function Topbar({ setMobileOpen }) {
  const navigate = useNavigate();
  return <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-[#0b0d12]/80 px-5 backdrop-blur-xl sm:px-8"><button type="button" onClick={() => setMobileOpen(true)} className="rounded-md p-2 text-slate-300 lg:hidden"><Menu className="h-5 w-5" /></button><p className="hidden text-sm text-slate-500 lg:block">Risk intelligence, made clear.</p><Button size="sm" icon={Scan} onClick={() => navigate('/analyze')}>New analysis</Button></header>;
}
