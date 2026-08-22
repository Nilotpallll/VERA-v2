import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, Scale, Film, MessageSquare, Globe2, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard({ onRunDemo }) {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-5xl space-y-12 pb-16 pt-6 sm:pt-10">
      {/* Hero Section */}
      <section className="space-y-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream-100 border border-gold-500/30 text-gold-800 text-xs font-semibold tracking-wider uppercase shadow-2xs">
          <Sparkles className="h-3.5 w-3.5 text-gold-600" />
          <span>SEBI-Grounded Fraud Defense</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-navy-950 leading-[1.1]">
          Before you invest, <br />
          <span className="gold-gradient-text italic font-normal">let VERA test.</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed">
          VERA provides retail investors with immediate, explainable intelligence on suspicious tips, executive deepfake videos, and fraudulent trading platforms. Every check is cross-verified against official SEBI investor-protection regulations and registered-intermediary data.
        </p>

        {/* Visible SEBI Value Proposition Guarantee */}
        <div className="p-4 rounded-[16px] bg-cream-50 border border-gold-500/30 flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <p className="text-xs font-semibold text-navy-950">
            Core Guarantee: Every check is verified against official SEBI investor-protection guidelines and SEBI’s registered-intermediary registry data.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            onClick={() => navigate('/analyze')}
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-[14px] bg-gradient-to-r from-navy-950 to-navy-900 hover:from-navy-900 hover:to-navy-800 text-white font-semibold text-sm tracking-wide shadow-luxury-hover border border-gold-500/30 transition active:scale-[0.98]"
          >
            <span>Launch Verification Panel</span>
            <ArrowRight className="h-4 w-4 text-gold-400" />
          </button>
          <button
            onClick={() => navigate('/history')}
            className="px-6 py-3.5 rounded-[14px] bg-white hover:bg-slate-50 text-navy-950 font-semibold text-sm border border-slate-200 shadow-2xs transition"
          >
            View Audit History
          </button>
        </div>
      </section>

      {/* 3 Pillar Modality Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <div className="luxury-card p-6 bg-white flex flex-col justify-between">
          <div className="space-y-3">
            <div className="h-10 w-10 rounded-[12px] bg-cream-100 border border-gold-500/20 flex items-center justify-center text-gold-700">
              <MessageSquare className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-serif font-bold text-navy-950">Messages & Tips</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Scans WhatsApp, SMS, and Telegram tips for guaranteed return promises, urgency pressure, and unverified advisory pitches.
            </p>
          </div>
          <button
            onClick={() => onRunDemo?.('advisor')}
            className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-gold-700 hover:text-gold-900 transition"
          >
            <span>Run 40% Return Sample</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="luxury-card p-6 bg-white flex flex-col justify-between">
          <div className="space-y-3">
            <div className="h-10 w-10 rounded-[12px] bg-cream-100 border border-gold-500/20 flex items-center justify-center text-rose-600">
              <Film className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-serif font-bold text-navy-950">Deepfake Media</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              EfficientNet-B7 deep learning inspection for AI face-swaps, synthetic lip-sync boundaries, and Grad-CAM attention heatmaps.
            </p>
          </div>
          <button
            onClick={() => onRunDemo?.('deepfake')}
            className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-gold-700 hover:text-gold-900 transition"
          >
            <span>Run Video Deepfake Sample</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="luxury-card p-6 bg-white flex flex-col justify-between">
          <div className="space-y-3">
            <div className="h-10 w-10 rounded-[12px] bg-cream-100 border border-gold-500/20 flex items-center justify-center text-emerald-600">
              <Globe2 className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-serif font-bold text-navy-950">Platforms & URLs</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Evaluates suspicious investment portals, high-risk TLDs (.xyz, .top), and cross-checks claimed registration IDs with SEBI.
            </p>
          </div>
          <button
            onClick={() => onRunDemo?.('telegram')}
            className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-gold-700 hover:text-gold-900 transition"
          >
            <span>Run Impersonation Sample</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Registry Statistics Strip */}
      <section className="p-6 rounded-[20px] bg-white border border-slate-200/80 shadow-luxury flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-cream-100 border border-gold-500/30 flex items-center justify-center text-gold-700">
            <Scale className="h-6 w-6" />
          </div>
          <div>
            <h4 className="text-base font-serif font-bold text-navy-950">Official SEBI Registry Intermediaries</h4>
            <p className="text-xs text-slate-500">
              Investment Advisers, Research Analysts, Portfolio Managers & FVCIs
            </p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div>
            <span className="block text-2xl font-serif font-bold text-navy-950">4,042</span>
            <span className="text-[11px] font-medium text-slate-400 uppercase">Live Records Indexed</span>
          </div>
          <div>
            <span className="block text-2xl font-serif font-bold text-emerald-700">100%</span>
            <span className="text-[11px] font-medium text-slate-400 uppercase">SEBI Alignment</span>
          </div>
        </div>
      </section>
    </div>
  );
}
