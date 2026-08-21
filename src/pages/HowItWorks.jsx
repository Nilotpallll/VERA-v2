import React from 'react';
import { Cpu, ShieldCheck, Database, FileSearch, Layers, Sparkles, AlertTriangle, Video, MessageSquare, Globe2 } from 'lucide-react';
import Card from '../components/Card';
import Badge from '../components/Badge';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Multi-Modal Ingestion',
      category: 'Input Layer',
      icon: Database,
      desc: 'Users submit media files (video/audio), chat transcripts, direct messages, or trading platform URLs.',
      signals: ['File headers & container decoding', 'OCR on screenshot uploads', 'URL domain extraction']
    },
    {
      step: '02',
      title: 'Signal Extraction & Biometrics',
      category: 'Feature Extraction',
      icon: FileSearch,
      desc: 'The pipeline extracts discrete acoustic, facial, linguistic, and network indicators.',
      signals: ['Facial bounding box landmark jitter', 'Voice clone spectral harmonic variance', 'Predatory urgency velocity NLP']
    },
    {
      step: '03',
      title: 'Registry & Blacklist Cross-Check',
      category: 'Regulatory Verification',
      icon: ShieldCheck,
      desc: 'Cross-checks claimed entities against real-world regulatory databases and domain intelligence.',
      signals: ['FINRA BrokerCheck & SEC EDGAR', 'FCA ScamSmart / IOSCO Alert list', 'WHOIS domain creation date & offshore DNS']
    },
    {
      step: '04',
      title: 'Risk Fusion Matrix',
      category: 'Deterministic Scoring',
      icon: Layers,
      desc: 'Calculates weighted risk attribution across Deepfake (0-100), Communication (0-100), and Platform (0-100) vectors.',
      signals: ['Multi-vector Bayesian weighting', 'Threshold classification (Low/Med/High/Critical)', 'Confidence score calculation']
    },
    {
      step: '05',
      title: 'Explainable Fraud Alert',
      category: 'User Delivery',
      icon: Cpu,
      desc: 'Generates evidence-backed finding cards, extracted signal quotes, and an actionable priority-ranked response plan.',
      signals: ['Specific forensic signal citations', 'Clear non-legal hedged terminology', 'Direct links to official reporting portals']
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 pt-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/80 text-cyan-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>TECHNICAL ARCHITECTURE & PIPELINE</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-mono tracking-tight">
          How VERA Analyzes Risk
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          VERA applies multi-modal forensic heuristics to synthesize video, text, and domain risk into explainable early warnings for retail investors.
        </p>
      </div>

      {/* 5-Step Pipeline Flow */}
      <div className="space-y-4">
        {steps.map((item, index) => {
          const Icon = item.icon;
          return (
            <div 
              key={item.step}
              className="bg-navy-900 border border-navy-700/80 rounded-xl p-5 hover:border-navy-600 transition-all flex flex-col sm:flex-row gap-5 items-start"
            >
              {/* Step Number & Icon */}
              <div className="flex items-center gap-3 sm:flex-col sm:items-center sm:justify-center bg-navy-950 border border-navy-800 rounded-lg p-3 sm:w-24 shrink-0">
                <span className="font-mono text-xs font-bold text-cyan-400">STEP</span>
                <span className="font-mono text-2xl font-black text-slate-100">{item.step}</span>
                <Icon className="w-4 h-4 text-slate-400 mt-1" />
              </div>

              {/* Step Details */}
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-100 font-mono">
                    {item.title}
                  </h3>
                  <Badge variant="cyan" size="sm">
                    {item.category}
                  </Badge>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.desc}
                </p>

                {/* Sub Signals */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {item.signals.map((sig, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="text-[11px] font-mono bg-navy-950 text-slate-400 border border-navy-800 px-2.5 py-1 rounded"
                    >
                      • {sig}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3 Forensic Deep Dives */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
        <Card 
          title="Deepfake Forensics"
          badge={<Badge variant="purple" size="sm">Biometrics</Badge>}
        >
          <div className="space-y-2 text-xs text-slate-300">
            <p>
              Scans 60fps frame buffers for GAN generator boundaries, eye-blink rhythm irregularities, and phoneme-viseme lip synchronization failure.
            </p>
            <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-navy-800">
              Primary model: Wav2Lip & Face-Swap Artifact Detector
            </div>
          </div>
        </Card>

        <Card 
          title="Linguistic NLP Heuristics"
          badge={<Badge variant="cyan" size="sm">Urgency & Yield</Badge>}
        >
          <div className="space-y-2 text-xs text-slate-300">
            <p>
              Identifies guaranteed return promises, artificial countdown urgency, and unauthorized communication redirects (e.g. VIP Telegram channels).
            </p>
            <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-navy-800">
              Primary model: Predatory Solicitation NLP Vector
            </div>
          </div>
        </Card>

        <Card 
          title="Platform & Infrastructure"
          badge={<Badge variant="blue" size="sm">Registries</Badge>}
        >
          <div className="space-y-2 text-xs text-slate-300">
            <p>
              Queries domain WHOIS creation dates, offshore privacy proxies, and checks license claims against SEC, CFTC, and FCA registries.
            </p>
            <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-navy-800">
              Primary model: Domain & Regulatory Verification Check
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
