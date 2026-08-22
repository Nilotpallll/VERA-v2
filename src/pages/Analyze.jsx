import React, { useState } from 'react';
import { Globe2, MessageSquare, ShieldAlert, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import UploadZone from '../components/UploadZone';
import MessageInput from '../components/MessageInput';
import PlatformInput from '../components/PlatformInput';
import { DEMO_SCENARIOS } from '../data/mockData';
import { analyzeCustomContent } from '../services/mockAnalysis';
import { analyzeWithApi } from '../services/analysisApi';

const modes = [{ id: 'message', label: 'Message', icon: MessageSquare }, { id: 'media', label: 'Media', icon: Video }, { id: 'platform', label: 'Website', icon: Globe2 }];

export default function Analyze({ onCompleteScan }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('message');
  const [messageText, setMessageText] = useState(''); const [sender, setSender] = useState(''); const [channel, setChannel] = useState('');
  const [mediaFile, setMediaFile] = useState(null); const [claimedPerson, setClaimedPerson] = useState('');
  const [platformUrl, setPlatformUrl] = useState(''); const [platformName, setPlatformName] = useState(''); const [regNumber, setRegNumber] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false); const [error, setError] = useState('');
  const loadDemo = () => { const demo = DEMO_SCENARIOS.advisor; setActiveTab('message'); setMessageText(demo.inputData.messageText); setSender(demo.inputData.sender); setChannel(demo.inputData.platformName); };
  const submit = async () => {
    setError('');
    if ((activeTab === 'message' && !messageText.trim()) || (activeTab === 'media' && !mediaFile) || (activeTab === 'platform' && !platformUrl.trim())) { setError('Add the content you want VERA to screen.'); return; }
    setIsSubmitting(true);
    try { const payload = { type: activeTab, messageText, mediaFile, platformUrl, platformName, sender, channel, claimedPerson }; let result; try { result = await analyzeWithApi(payload); } catch { result = analyzeCustomContent({ type: activeTab, text: messageText, url: platformUrl, file: mediaFile, sender: sender || claimedPerson, platformName }); } onCompleteScan?.(result); navigate('/results', { state: { result } }); } finally { setIsSubmitting(false); }
  };
  return <div className="mx-auto max-w-3xl pb-14 pt-6 sm:pt-12"><p className="text-xs font-medium uppercase tracking-[0.2em] text-teal-300">Analysis</p><h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">What would you like to check?</h1><p className="mt-3 text-sm leading-6 text-slate-500">Share one item at a time for a focused risk assessment.</p><div className="mt-9 rounded-2xl border border-white/10 bg-white/[0.03]"><div className="grid grid-cols-3 border-b border-white/10">{modes.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => { setActiveTab(id); setError(''); }} className={`flex items-center justify-center gap-2 px-2 py-4 text-sm transition ${activeTab === id ? 'border-b-2 border-teal-300 text-white' : 'text-slate-500 hover:text-slate-300'}`}><Icon className="h-4 w-4" />{label}</button>)}</div><div className="p-5 sm:p-8">{activeTab === 'message' && <MessageInput messageText={messageText} setMessageText={setMessageText} sender={sender} setSender={setSender} channel={channel} setChannel={setChannel} onSelectPreset={loadDemo} />}{activeTab === 'media' && <UploadZone file={mediaFile} setFile={setMediaFile} claimedPerson={claimedPerson} setClaimedPerson={setClaimedPerson} onSelectPreset={() => {}} />}{activeTab === 'platform' && <PlatformInput url={platformUrl} setUrl={setPlatformUrl} platformName={platformName} setPlatformName={setPlatformName} regNumber={regNumber} setRegNumber={setRegNumber} onSelectPreset={() => {}} />}{error && <p className="mt-5 text-sm text-rose-300">{error}</p>}<div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5"><p className="hidden text-xs text-slate-600 sm:block">Your input is used only for this analysis.</p><Button className="w-full sm:w-auto" size="lg" icon={ShieldAlert} disabled={isSubmitting} onClick={submit}>{isSubmitting ? 'Analyzing…' : 'Analyze risk'}</Button></div></div></div></div>;
}
