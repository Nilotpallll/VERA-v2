import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import UnifiedCheckZone from '../components/UnifiedCheckZone';
import { DEMO_SCENARIOS } from '../data/mockData';
import { analyzeWithApi } from '../services/analysisApi';
import { analyzeCustomContent } from '../services/mockAnalysis';
import { ShieldCheck, Sparkles, Scale, Info } from 'lucide-react';

export default function Analyze({ onCompleteScan }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [inputContent, setInputContent] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [claimedEntity, setClaimedEntity] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');

  // Handle demo scenario param from dashboard
  useEffect(() => {
    const demoKey = searchParams.get('demo');
    if (demoKey && DEMO_SCENARIOS[demoKey]) {
      handleLoadPreset(demoKey);
    }
  }, [searchParams]);

  const handleLoadPreset = (scenarioKey) => {
    setError('');
    const scenario = DEMO_SCENARIOS[scenarioKey];
    if (!scenario) return;

    if (scenario.type === 'media') {
      setInputContent('');
      setUploadedFile({
        name: 'ceo_deepfake_promo.mp4',
        type: 'video/mp4',
        size: 14 * 1024 * 1024
      });
      setClaimedEntity('SEBI Registered Broker MD');
    } else if (scenario.type === 'platform') {
      setInputContent(scenario.inputData?.platformUrl || 'https://sebi-profit-invest-official.xyz/register');
      setUploadedFile(null);
      setClaimedEntity('SEBI Official Portal');
    } else {
      setInputContent(scenario.inputData?.messageText || '');
      setUploadedFile(null);
      setClaimedEntity(scenario.inputData?.sender || 'Capital Advisers Pvt Ltd');
    }
  };

  const handleAnalyze = async () => {
    setError('');
    const textTrimmed = (inputContent || '').trim();

    if (!textTrimmed && !uploadedFile) {
      setError('Please paste text, a URL, or upload a video / image to check.');
      return;
    }

    setIsAnalyzing(true);

    try {
      let routedType = 'message';
      let payload = {
        messageText: textTrimmed,
        mediaFile: uploadedFile,
        platformUrl: '',
        claimedPerson: claimedEntity
      };

      if (uploadedFile) {
        routedType = 'media';
        payload.type = 'media';
      } else if (/^(https?:\/\/|www\.)/i.test(textTrimmed) || textTrimmed.includes('.com') || textTrimmed.includes('.xyz')) {
        routedType = 'platform';
        payload.type = 'platform';
        payload.platformUrl = textTrimmed;
      } else {
        routedType = 'message';
        payload.type = 'message';
      }

      let result;
      try {
        result = await analyzeWithApi(payload);
      } catch (err) {
        console.warn('API call fallback to local analysis engine:', err.message);
        result = analyzeCustomContent({
          type: routedType,
          text: textTrimmed,
          url: payload.platformUrl,
          file: uploadedFile,
          sender: claimedEntity
        });
      }

      // Pass result to parent state and navigate to Results screen
      onCompleteScan?.(result);
      navigate('/results', { state: { result } });
    } catch (err) {
      setError('An unexpected error occurred during verification. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl pb-16 pt-4 sm:pt-8">
      {/* Refined Luxury Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream-100 border border-gold-500/30 text-gold-800 text-xs font-semibold tracking-wider uppercase mb-4 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Unified Intelligence Engine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-navy-950">
          Verify Financial Content
        </h1>
        <p className="mt-3 text-sm text-slate-500 font-sans leading-relaxed">
          Drop any suspicious message, deepfake video, or platform URL. VERA extracts biometric, linguistic, and regulatory features and cross-references SEBI’s registered database.
        </p>
      </div>

      {/* Unified Verification Dropzone & Check Panel */}
      <UnifiedCheckZone
        inputContent={inputContent}
        setInputContent={setInputContent}
        uploadedFile={uploadedFile}
        setUploadedFile={setUploadedFile}
        claimedEntity={claimedEntity}
        setClaimedEntity={setClaimedEntity}
        onAnalyze={handleAnalyze}
        isAnalyzing={isAnalyzing}
        onSelectPreset={handleLoadPreset}
      />

      {error && (
        <div className="mt-4 p-4 rounded-[14px] bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
          <Info className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* SEBI Compliance Scope Guarantee Cards */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-5 rounded-[18px] bg-white border border-slate-200/80 shadow-luxury">
          <div className="w-9 h-9 rounded-full bg-cream-100 border border-gold-500/20 flex items-center justify-center text-gold-700 mb-3">
            <Scale className="w-4 h-4" />
          </div>
          <h4 className="text-sm font-serif font-bold text-navy-950">SEBI Regulation Mapping</h4>
          <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
            Checks against SEBI (Investment Advisers) Regulations 2013 & Prohibition of Fraudulent Trade Practices.
          </p>
        </div>

        <div className="p-5 rounded-[18px] bg-white border border-slate-200/80 shadow-luxury">
          <div className="w-9 h-9 rounded-full bg-cream-100 border border-gold-500/20 flex items-center justify-center text-gold-700 mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <h4 className="text-sm font-serif font-bold text-navy-950">4,042+ Intermediaries</h4>
          <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
            Instant lookups across Investment Advisers, Research Analysts, Portfolio Managers, and FVCIs.
          </p>
        </div>

        <div className="p-5 rounded-[18px] bg-white border border-slate-200/80 shadow-luxury">
          <div className="w-9 h-9 rounded-full bg-cream-100 border border-gold-500/20 flex items-center justify-center text-gold-700 mb-3">
            <Sparkles className="w-4 h-4 text-gold-600" />
          </div>
          <h4 className="text-sm font-serif font-bold text-navy-950">Biometric & Linguistic AI</h4>
          <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
            Multi-modal analysis evaluating facial artifacts, synthetic speech patterns, urgency, and UPI flags.
          </p>
        </div>
      </div>
    </div>
  );
}
