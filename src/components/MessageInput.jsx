import React from 'react';
import { MessageSquare, User, Globe, AlertTriangle } from 'lucide-react';
import Button from './Button';

export default function MessageInput({ 
  messageText, 
  setMessageText, 
  sender, 
  setSender, 
  channel, 
  setChannel, 
  onSelectPreset 
}) {
  return (
    <div className="space-y-4">
      {/* Message Textarea */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider">
            Suspicious Message / Email / Chat Content *
          </label>
          <span className="text-[11px] font-mono text-slate-500">
            {messageText.length} characters
          </span>
        </div>
        <textarea
          rows={6}
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          placeholder="Paste suspicious direct message, WhatsApp/Telegram text, investment email, or investment pitch here..."
          className="w-full bg-navy-950 border border-navy-700 rounded-md p-3.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono leading-relaxed resize-y"
        />
      </div>

      {/* Sender and Channel fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
            Claimed Sender / Handle
          </label>
          <div className="relative">
            <User className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              placeholder="e.g. @VanguardVIP_Support, Sarah J."
              className="w-full bg-navy-950 border border-navy-700 rounded-md pl-9 pr-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
            Communication Channel
          </label>
          <div className="relative">
            <Globe className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              placeholder="e.g. Telegram, WhatsApp, Email, Discord"
              className="w-full bg-navy-950 border border-navy-700 rounded-md pl-9 pr-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
            />
          </div>
        </div>
      </div>

      {/* Preset Banner */}
      <div className="bg-navy-950/80 border border-navy-800 rounded-lg p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-amber-400" />
          <span className="text-xs text-slate-300 font-medium">Demo Preset: Fake Financial Advisor (Vanguard Impersonation)</span>
        </div>
        <Button 
          variant="demo" 
          size="sm" 
          onClick={onSelectPreset}
        >
          Load Advisor Demo
        </Button>
      </div>
    </div>
  );
}
