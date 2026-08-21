import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Video, MessageSquare, Globe2, ArrowRight, Zap, CheckCircle, ShieldCheck, Sparkles, Activity, Lock, Cpu } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';

export default function Dashboard({ onRunDemo }) {
  const navigate = useNavigate();

  const handleLaunchAdvisorDemo = () => {
    if (onRunDemo) {
      onRunDemo('advisor');
    } else {
      navigate('/analyze?demo=advisor');
    }
  };

  return (
    <div className="space-y-10 max-w-6xl mx-auto pb-12">
      {/* Hero Section */}
      <section className="relative pt-6 pb-4">
        <div className="flex flex-col items-start space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/80 text-cyan-300 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>VERA FRAUD & IMPERSONATION DEFENSE SYSTEM</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight leading-tight">
            Before You Invest, <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">
              Let VERA Test.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
            Submit suspicious investment videos, synthetic audio, advisor direct messages, or trading platforms. VERA analyzes multi-modal forensic risk signals in seconds with explainable evidence.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              variant="primary"
              size="lg"
              icon={ArrowRight}
              onClick={() => navigate('/analyze')}
            >
              Analyze Suspicious Content
            </Button>
            <Button
              variant="demo"
              size="lg"
              icon={Zap}
              onClick={handleLaunchAdvisorDemo}
            >
              ⚡ Run Live Demo Scan
            </Button>
          </div>
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8">
          <div className="bg-navy-900/90 border border-navy-800 rounded-lg p-3.5">
            <div className="text-xs font-mono text-slate-400 uppercase">Detection Engine</div>
            <div className="text-xl font-bold font-mono text-slate-100 mt-1">Multi-Modal</div>
            <div className="text-[11px] text-cyan-400 font-mono mt-0.5">Video • Text • Domain</div>
          </div>
          <div className="bg-navy-900/90 border border-navy-800 rounded-lg p-3.5">
            <div className="text-xs font-mono text-slate-400 uppercase">Analysis Speed</div>
            <div className="text-xl font-bold font-mono text-slate-100 mt-1">&lt; 2.5s</div>
            <div className="text-[11px] text-emerald-400 font-mono mt-0.5">Real-time Pipeline</div>
          </div>
          <div className="bg-navy-900/90 border border-navy-800 rounded-lg p-3.5">
            <div className="text-xs font-mono text-slate-400 uppercase">Confidence Rating</div>
            <div className="text-xl font-bold font-mono text-slate-100 mt-1">98.4%</div>
            <div className="text-[11px] text-slate-400 font-mono mt-0.5">Forensic Heuristics</div>
          </div>
          <div className="bg-navy-900/90 border border-navy-800 rounded-lg p-3.5">
            <div className="text-xs font-mono text-slate-400 uppercase">Explainability</div>
            <div className="text-xl font-bold font-mono text-slate-100 mt-1">100%</div>
            <div className="text-[11px] text-amber-400 font-mono mt-0.5">Evidence-Backed</div>
          </div>
        </div>
      </section>

      {/* 3 Core Capability Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-100 font-mono uppercase tracking-wider">
              Target Threat Vectors
            </h2>
            <p className="text-xs text-slate-400">
              Three specialized multi-signal forensic inspection modules.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Media */}
          <Card 
            className="hover:border-navy-600 transition-all"
            title="Synthetic Media & Deepfakes"
            badge={<Badge variant="purple" size="sm">Video / Audio</Badge>}
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-purple-950/60 border border-purple-800/50 flex items-center justify-center text-purple-400 mb-2">
                <Video className="w-5 h-5" />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Detects generative AI executive face-swaps, synthetic voice clones, phoneme-viseme lip desynchronization, and facial edge blurring.
              </p>
              <div className="pt-2 border-t border-navy-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Signal: Biometric Landmarks</span>
                <span className="text-purple-400 font-bold">GAN Forensics</span>
              </div>
            </div>
          </Card>

          {/* Card 2: Message */}
          <Card 
            className="hover:border-navy-600 transition-all"
            title="Advisor Impersonation & Chat"
            badge={<Badge variant="cyan" size="sm">NLP / Chat</Badge>}
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-950/60 border border-cyan-800/50 flex items-center justify-center text-cyan-400 mb-2">
                <MessageSquare className="w-5 h-5" />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Flags fake broker identities, guaranteed return promises, artificial countdown urgency, and unauthorized Telegram/WhatsApp redirection.
              </p>
              <div className="pt-2 border-t border-navy-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Signal: Predatory Velocity</span>
                <span className="text-cyan-400 font-bold">Linguistic NLP</span>
              </div>
            </div>
          </Card>

          {/* Card 3: Platform */}
          <Card 
            className="hover:border-navy-600 transition-all"
            title="Offshore Trading Platforms"
            badge={<Badge variant="blue" size="sm">Domain / Web</Badge>}
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-950/60 border border-blue-800/50 flex items-center justify-center text-blue-400 mb-2">
                <Globe2 className="w-5 h-5" />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Identifies disposable scam domains, fake FCA/SEC licenses, bulletproof offshore hosting, and irreversible crypto-only deposit channels.
              </p>
              <div className="pt-2 border-t border-navy-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Signal: Registry Cross-Check</span>
                <span className="text-blue-400 font-bold">WHOIS & DNS</span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Mini Visual Pipeline */}
      <section className="bg-navy-900/60 border border-navy-700/80 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-slate-100 text-sm tracking-wide uppercase font-mono">
              VERA Signal Extraction & Risk Fusion Architecture
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-500">Autonomous Pipeline</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center pt-2">
          <div className="bg-navy-950 p-3 rounded border border-navy-800 flex flex-col justify-center">
            <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase">Step 01</div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Multi-Modal Ingestion</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Video, Chat, Domain</div>
          </div>
          <div className="bg-navy-950 p-3 rounded border border-navy-800 flex flex-col justify-center">
            <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase">Step 02</div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Signal Extraction</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Acoustic & Biometrics</div>
          </div>
          <div className="bg-navy-950 p-3 rounded border border-navy-800 flex flex-col justify-center">
            <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase">Step 03</div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Registry Validation</div>
            <div className="text-[10px] text-slate-500 mt-0.5">SEC, FCA, WHOIS</div>
          </div>
          <div className="bg-navy-950 p-3 rounded border border-navy-800 flex flex-col justify-center">
            <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase">Step 04</div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Risk Fusion Engine</div>
            <div className="text-[10px] text-slate-500 mt-0.5">0-100 Threat Index</div>
          </div>
          <div className="bg-navy-950 p-3 rounded border border-red-900/50 bg-red-950/20 flex flex-col justify-center">
            <div className="text-[10px] font-mono text-red-400 font-bold uppercase">Step 05</div>
            <div className="text-xs font-semibold text-red-200 mt-1">Explainable Alert</div>
            <div className="text-[10px] text-red-400/80 mt-0.5">Evidence & Actions</div>
          </div>
        </div>
      </section>

      {/* Mandatory Trust & Legal Disclaimer */}
      <footer className="p-4 rounded-lg bg-navy-950 border border-navy-800/80 text-center">
        <p className="text-xs text-slate-500 leading-relaxed font-sans">
          <strong className="text-slate-400">Legal Notice:</strong> VERA is an AI-assisted early-warning system. It does not make legal determinations of fraud. Risk scores reflect algorithmic indicator likelihood. Always conduct independent verification before committing financial capital.
        </p>
      </footer>
    </div>
  );
}
