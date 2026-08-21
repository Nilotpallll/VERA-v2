import React from 'react';
import { Globe2, Building2, KeyRound, ShieldAlert } from 'lucide-react';
import Button from './Button';

export default function PlatformInput({ 
  url, 
  setUrl, 
  platformName, 
  setPlatformName, 
  regNumber, 
  setRegNumber, 
  onSelectPreset 
}) {
  return (
    <div className="space-y-4">
      {/* Platform URL */}
      <div>
        <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
          Platform Website URL or Domain Name *
        </label>
        <div className="relative">
          <Globe2 className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://apex-yield-wealth-portal.top or platform domain"
            className="w-full bg-navy-950 border border-navy-700 rounded-md pl-9 pr-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
          />
        </div>
        <p className="text-[11px] text-slate-400 mt-1">
          VERA will inspect WHOIS domain creation age, SSL issuer, DNS routing, and offshore registrar privacy shields.
        </p>
      </div>

      {/* Platform Entity Name and Claimed Reg Number */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
            Claimed Entity / Broker Name
          </label>
          <div className="relative">
            <Building2 className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={platformName}
              onChange={(e) => setPlatformName(e.target.value)}
              placeholder="e.g. Apex Yield Global Markets"
              className="w-full bg-navy-950 border border-navy-700 rounded-md pl-9 pr-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
            Claimed Registration / License # (Optional)
          </label>
          <div className="relative">
            <KeyRound className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={regNumber}
              onChange={(e) => setRegNumber(e.target.value)}
              placeholder="e.g. UK-CR-99201948 or SEC CIK"
              className="w-full bg-navy-950 border border-navy-700 rounded-md pl-9 pr-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>
        </div>
      </div>

      {/* Preset Banner */}
      <div className="bg-navy-950/80 border border-navy-800 rounded-lg p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Globe2 className="w-4 h-4 text-amber-400" />
          <span className="text-xs text-slate-300 font-medium">Demo Preset: Suspicious Offshore Trading Portal</span>
        </div>
        <Button 
          variant="demo" 
          size="sm" 
          onClick={onSelectPreset}
        >
          Load Platform Demo
        </Button>
      </div>
    </div>
  );
}
