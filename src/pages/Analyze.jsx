import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Video, MessageSquare, Globe2, Zap, ArrowRight, ShieldAlert, Sparkles, RefreshCw } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';
import UploadZone from '../components/UploadZone';
import MessageInput from '../components/MessageInput';
import PlatformInput from '../components/PlatformInput';
import AnalysisProgress from '../components/AnalysisProgress';
import { DEMO_SCENARIOS } from '../data/mockData';
import { analyzeCustomContent, analyzeScenario } from '../services/mockAnalysis';

export default function Analyze({ onCompleteScan }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Active tab: 'message' | 'media' | 'platform'
  const [activeTab, setActiveTab] = useState('message');
  
  // Progress State
  const [isScanning, setIsScanning] = useState(false);
  const [targetAnalysisTitle, setTargetAnalysisTitle] = useState('');
  const [currentResultPayload, setCurrentResultPayload] = useState(null);

  // Form Fields - Message Tab
  const [messageText, setMessageText] = useState(DEMO_SCENARIOS.advisor.inputData.messageText);
  const [sender, setSender] = useState(DEMO_SCENARIOS.advisor.inputData.sender);
  const [channel, setChannel] = useState(DEMO_SCENARIOS.advisor.inputData.platformName);

  // Form Fields - Media Tab
  const [mediaFile, setMediaFile] = useState({ name: DEMO_SCENARIOS.video.inputData.fileName, size: 14889779 });
  const [claimedPerson, setClaimedPerson] = useState(DEMO_SCENARIOS.video.inputData.claimedPerson);

  // Form Fields - Platform Tab
  const [platformUrl, setPlatformUrl] = useState(DEMO_SCENARIOS.platform.inputData.url);
  const [platformName, setPlatformName] = useState(DEMO_SCENARIOS.platform.inputData.claimedName);
  const [regNumber, setRegNumber] = useState(DEMO_SCENARIOS.platform.inputData.registrationNumber);

  // Active scenario tracker for clean demo routing
  const [activeScenarioKey, setActiveScenarioKey] = useState('advisor');

  // Handle URL query param (?demo=advisor etc)
  useEffect(() => {
    const demoParam = searchParams.get('demo');
    if (demoParam && DEMO_SCENARIOS[demoParam]) {
      loadScenario(demoParam);
    }
  }, [searchParams]);

  const loadScenario = (key) => {
    setActiveScenarioKey(key);
    const scenario = DEMO_SCENARIOS[key];
    if (!scenario) return;

    if (scenario.type === 'message') {
      setActiveTab('message');
      setMessageText(scenario.inputData.messageText);
      setSender(scenario.inputData.sender);
      setChannel(scenario.inputData.platformName);
    } else if (scenario.type === 'media') {
      setActiveTab('media');
      setMediaFile({ name: scenario.inputData.fileName, size: 14889779 });
      setClaimedPerson(scenario.inputData.claimedPerson);
    } else if (scenario.type === 'platform') {
      setActiveTab('platform');
      setPlatformUrl(scenario.inputData.url);
      setPlatformName(scenario.inputData.claimedName);
      setRegNumber(scenario.inputData.registrationNumber);
    }
  };

  const handleStartAnalysis = () => {
    let result;
    let title;

    if (activeScenarioKey && DEMO_SCENARIOS[activeScenarioKey]) {
      result = analyzeScenario(activeScenarioKey);
      title = result.title;
    } else {
      // User entered custom inputs
      if (activeTab === 'message') {
        result = analyzeCustomContent({
          type: 'message',
          text: messageText,
          sender,
          platformName: channel
        });
        title = sender ? `Message from ${sender}` : 'Direct Message Content';
      } else if (activeTab === 'media') {
        result = analyzeCustomContent({
          type: 'media',
          file: mediaFile,
          sender: claimedPerson
        });
        title = mediaFile?.name || 'Uploaded Video Stream';
      } else {
        result = analyzeCustomContent({
          type: 'platform',
          url: platformUrl,
          platformName
        });
        title = platformUrl || 'Web Trading Platform';
      }
    }

    setTargetAnalysisTitle(title);
    setCurrentResultPayload(result);
    setIsScanning(true);
  };

  const handleScanFinished = () => {
    if (onCompleteScan && currentResultPayload) {
      onCompleteScan(currentResultPayload);
    }
    navigate('/results', { state: { result: currentResultPayload } });
  };

  if (isScanning) {
    return (
      <AnalysisProgress 
        scenarioTitle={targetAnalysisTitle} 
        onComplete={handleScanFinished} 
      />
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-mono tracking-tight flex items-center gap-2.5">
            <span>CONTENT RISK ANALYZER</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Submit media, chat messages, or trading domains for multi-signal fraud inspection.
          </p>
        </div>

        {/* Global 1-Click "Load Demo" Button */}
        <div className="flex items-center gap-2 bg-navy-900 border border-amber-500/40 p-1.5 rounded-lg">
          <span className="text-[11px] font-mono text-amber-300 font-semibold px-2 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 fill-amber-400" />
            DEMO SCENARIOS:
          </span>
          <button
            type="button"
            onClick={() => loadScenario('advisor')}
            className={`px-2.5 py-1 text-xs rounded font-mono transition-colors ${
              activeScenarioKey === 'advisor' && activeTab === 'message'
                ? 'bg-amber-500 text-navy-950 font-bold'
                : 'text-slate-300 hover:bg-navy-800'
            }`}
          >
            1. Fake Advisor
          </button>
          <button
            type="button"
            onClick={() => loadScenario('video')}
            className={`px-2.5 py-1 text-xs rounded font-mono transition-colors ${
              activeScenarioKey === 'video' && activeTab === 'media'
                ? 'bg-amber-500 text-navy-950 font-bold'
                : 'text-slate-300 hover:bg-navy-800'
            }`}
          >
            2. Deepfake Video
          </button>
          <button
            type="button"
            onClick={() => loadScenario('platform')}
            className={`px-2.5 py-1 text-xs rounded font-mono transition-colors ${
              activeScenarioKey === 'platform' && activeTab === 'platform'
                ? 'bg-amber-500 text-navy-950 font-bold'
                : 'text-slate-300 hover:bg-navy-800'
            }`}
          >
            3. Scam Platform
          </button>
        </div>
      </div>

      {/* Main Analysis Container */}
      <div className="bg-navy-900 border border-navy-700/80 rounded-xl overflow-hidden shadow-2xl">
        {/* 3 Modality Tabs */}
        <div className="grid grid-cols-3 border-b border-navy-700/80 bg-navy-950/60">
          <button
            type="button"
            onClick={() => { setActiveTab('message'); setActiveScenarioKey(activeScenarioKey === 'advisor' ? 'advisor' : null); }}
            className={`py-3.5 px-4 text-xs font-mono font-semibold flex items-center justify-center gap-2 transition-all border-b-2 ${
              activeTab === 'message'
                ? 'border-cyan-500 text-cyan-400 bg-navy-900'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-navy-900/50'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat / Direct Message</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('media'); setActiveScenarioKey(activeScenarioKey === 'video' ? 'video' : null); }}
            className={`py-3.5 px-4 text-xs font-mono font-semibold flex items-center justify-center gap-2 transition-all border-b-2 ${
              activeTab === 'media'
                ? 'border-cyan-500 text-cyan-400 bg-navy-900'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-navy-900/50'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Video / Audio Media</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('platform'); setActiveScenarioKey(activeScenarioKey === 'platform' ? 'platform' : null); }}
            className={`py-3.5 px-4 text-xs font-mono font-semibold flex items-center justify-center gap-2 transition-all border-b-2 ${
              activeTab === 'platform'
                ? 'border-cyan-500 text-cyan-400 bg-navy-900'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-navy-900/50'
            }`}
          >
            <Globe2 className="w-4 h-4" />
            <span>Platform / Website URL</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-6 space-y-6">
          {activeTab === 'message' && (
            <MessageInput
              messageText={messageText}
              setMessageText={(txt) => { setMessageText(txt); setActiveScenarioKey(null); }}
              sender={sender}
              setSender={(s) => { setSender(s); setActiveScenarioKey(null); }}
              channel={channel}
              setChannel={(c) => { setChannel(c); setActiveScenarioKey(null); }}
              onSelectPreset={() => loadScenario('advisor')}
            />
          )}

          {activeTab === 'media' && (
            <UploadZone
              file={mediaFile}
              setFile={(f) => { setMediaFile(f); setActiveScenarioKey(null); }}
              claimedPerson={claimedPerson}
              setClaimedPerson={(p) => { setClaimedPerson(p); setActiveScenarioKey(null); }}
              onSelectPreset={() => loadScenario('video')}
            />
          )}

          {activeTab === 'platform' && (
            <PlatformInput
              url={platformUrl}
              setUrl={(u) => { setPlatformUrl(u); setActiveScenarioKey(null); }}
              platformName={platformName}
              setPlatformName={(pn) => { setPlatformName(pn); setActiveScenarioKey(null); }}
              regNumber={regNumber}
              setRegNumber={(rn) => { setRegNumber(rn); setActiveScenarioKey(null); }}
              onSelectPreset={() => loadScenario('platform')}
            />
          )}

          {/* Action Trigger Bar */}
          <div className="pt-4 border-t border-navy-800 flex flex-wrap items-center justify-between gap-3">
            <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span>Multi-vector heuristics configured</span>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="primary"
                size="lg"
                icon={ShieldAlert}
                onClick={handleStartAnalysis}
                className="w-full sm:w-auto font-mono uppercase tracking-wider"
              >
                Analyze & Scan Risk
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
