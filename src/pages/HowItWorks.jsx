import React from 'react';
import { ShieldCheck, Database, Layers, Sparkles, Scale, Film, MessageSquare, Eye, CheckCircle2 } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Unified Ingestion & MIME Auto-Detection',
      category: 'Ingestion Layer',
      icon: Database,
      desc: 'Users drop video, screenshot images, text messages, or URLs in one single zone. The engine inspects file MIME headers and auto-routes without manual mode selection.',
      signals: ['Video payload decoding (MP4/MOV/AVI)', 'PyTesseract OCR on screenshot uploads', 'URL domain extraction & canonicalization']
    },
    {
      step: '02',
      title: 'EfficientNet-B7 Deepfake Vision & Grad-CAM',
      category: 'Media ML Pipeline',
      icon: Film,
      desc: 'Videos & images undergo MTCNN face-crop alignment, followed by fine-tuned EfficientNet-B7 binary classification with Grad-CAM activation heatmap generation.',
      signals: ['MTCNN aligned face crops & landmark stability', 'Texture & perioral boundary artifact detection', 'Grad-CAM heatmaps highlight synthetic anomalies']
    },
    {
      step: '03',
      title: 'SEBI-Grounded NLP Text Classifier',
      category: 'Text & Linguistic NLP',
      icon: MessageSquare,
      desc: 'Evaluates messages using a classifier trained on 3,000+ labeled financial fraud vs legitimate texts (TF-IDF + Logistic Regression & DistilBERT) combined with deterministic regex.',
      signals: ['Guaranteed 40%+ return pattern detection', 'Urgency velocity (e.g. "Only 5 slots left")', 'Suspicious UPI handle & crypto channel diversion']
    },
    {
      step: '04',
      title: 'Official SEBI Registry Cross-Verification',
      category: 'Regulatory Verification',
      icon: Scale,
      desc: 'Direct SQL cross-reference against 4,042+ official SEBI registered Investment Advisers (INA), Research Analysts (INH), Portfolio Managers (INP), and Debarred entities.',
      signals: ['Registration number format normalization', 'Fuzzy name matching against SEBI registry tables', 'Debarred entity alert & risk escalation']
    },
    {
      step: '05',
      title: 'Multi-Modal Risk Fusion & Explainable Verdict',
      category: 'Fusion Engine',
      icon: Layers,
      desc: 'Aggregates signals across Communication, Deepfake, and Platform vectors into a calibrated 0-100 SEBI Risk Index with actionable investor guidance.',
      signals: ['Plain-language threat synthesis', 'Direct citations to SEBI regulations', 'Direct link to official SEBI SCORES portal']
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-16 pt-4 sm:pt-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream-100 border border-gold-500/30 text-gold-800 text-xs font-semibold tracking-wider uppercase shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Architecture & Regulatory Grounding</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-navy-950 tracking-tight">
          How VERA Analyzes Financial Risk
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
          Combining genuinely trained deep learning models with deterministic SEBI investor-protection regulations for zero-hallucination fraud screening.
        </p>
      </div>

      {/* 5 Step Pipeline Cards */}
      <div className="space-y-4">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.step} className="luxury-card p-6 bg-white flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-[14px] bg-cream-100 border border-gold-500/25 flex items-center justify-center text-gold-700 font-serif font-bold text-lg shrink-0">
                  {s.step}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 bg-cream-50 border border-gold-500/20 px-2 py-0.5 rounded-full">
                      {s.category}
                    </span>
                  </div>
                  <h3 className="text-base font-serif font-bold text-navy-950 mt-1">{s.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 max-w-xl leading-relaxed">{s.desc}</p>
                </div>
              </div>

              {/* Signals */}
              <div className="border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 space-y-1.5 shrink-0 md:w-72">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Key Extraction Signals</span>
                {s.signals.map((sig, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{sig}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
