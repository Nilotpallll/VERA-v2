import React from 'react';
import { ArrowRight, FileText, Globe2, ShieldCheck, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const checks = [
  { icon: FileText, title: 'Messages', detail: 'Pressure tactics and impersonation signals.' },
  { icon: Video, title: 'Media', detail: 'Synthetic video and audio indicators.' },
  { icon: Globe2, title: 'Websites', detail: 'Risky domains and claimed platforms.' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  return <div className="mx-auto max-w-5xl space-y-14 pb-14 pt-6 sm:pt-12">
    <section className="max-w-3xl">
      <div className="mb-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-teal-300"><span className="h-2 w-2 rounded-full bg-teal-300" />Private risk screening</div>
      <h1 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">Verify before you trust.</h1>
      <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">VERA screens suspicious messages, media, and websites for fraud signals—then gives you a clear, evidence-led risk assessment.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Button size="lg" icon={ArrowRight} onClick={() => navigate('/analyze')}>Start an analysis</Button><button onClick={() => navigate('/history')} className="px-4 text-sm text-slate-400 transition hover:text-white">View recent checks</button></div>
    </section>
    <section className="border-y border-white/10 py-8"><div className="grid gap-8 sm:grid-cols-3">{checks.map(({ icon: Icon, title, detail }) => <div key={title} className="flex gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-teal-300/20 bg-teal-300/10 text-teal-200"><Icon className="h-4 w-4" /></div><div><h2 className="font-medium text-slate-100">{title}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{detail}</p></div></div>)}</div></section>
    <div className="flex items-center gap-3 text-sm text-slate-500"><ShieldCheck className="h-4 w-4 text-teal-300" />VERA flags indicators—not legal or financial conclusions.</div>
  </div>;
}
