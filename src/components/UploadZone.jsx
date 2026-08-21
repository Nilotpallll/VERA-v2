import React, { useState } from 'react';
import { UploadCloud, Video, Music, FileCheck, Film, AlertCircle } from 'lucide-react';
import Button from './Button';

export default function UploadZone({ file, setFile, claimedPerson, setClaimedPerson, onSelectPreset }) {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-4">
      {/* File Dropzone */}
      <div 
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-all ${
          dragActive 
            ? 'border-cyan-500 bg-cyan-950/20' 
            : file 
            ? 'border-cyan-500/60 bg-navy-950/80' 
            : 'border-navy-700 hover:border-navy-600 bg-navy-950/40'
        }`}
      >
        <input 
          type="file" 
          id="media-upload" 
          accept="video/*,audio/*" 
          className="hidden" 
          onChange={handleChange}
        />
        
        {file ? (
          <div className="flex flex-col items-center justify-center space-y-2">
            <div className="w-12 h-12 rounded-lg bg-cyan-950 border border-cyan-500/50 flex items-center justify-center text-cyan-400">
              <FileCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-slate-100 text-sm font-mono">{file.name}</p>
              <p className="text-xs text-slate-400">
                {(file.size ? (file.size / (1024 * 1024)).toFixed(2) : '14.2')} MB • Ready for deepfake & biometric extraction
              </p>
            </div>
            <label 
              htmlFor="media-upload" 
              className="text-xs text-cyan-400 hover:text-cyan-300 underline cursor-pointer pt-1"
            >
              Choose different file
            </label>
          </div>
        ) : (
          <label htmlFor="media-upload" className="cursor-pointer flex flex-col items-center justify-center space-y-3">
            <div className="w-12 h-12 rounded-lg bg-navy-800 border border-navy-700 flex items-center justify-center text-slate-400">
              <UploadCloud className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">
                Drag & drop video/audio or <span className="text-cyan-400 underline">browse files</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Supports MP4, MOV, WebM, MP3, WAV (Max 50MB)
              </p>
            </div>
          </label>
        )}
      </div>

      {/* Optional Metadata: Claimed Person / Entity */}
      <div>
        <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
          Claimed Identity / Executive (Optional)
        </label>
        <input
          type="text"
          value={claimedPerson}
          onChange={(e) => setClaimedPerson(e.target.value)}
          placeholder="e.g. Elon Musk, Michael Saylor, Cathie Wood"
          className="w-full bg-navy-950 border border-navy-700 rounded-md px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
        />
        <p className="text-[11px] text-slate-400 mt-1">
          Used to cross-reference known biometric synthetic voice and facial models.
        </p>
      </div>

      {/* Quick Demo Video Scenario Button */}
      <div className="bg-navy-950/80 border border-navy-800 rounded-lg p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Film className="w-4 h-4 text-amber-400" />
          <span className="text-xs text-slate-300 font-medium">Demo Preset: Deepfake Executive Video</span>
        </div>
        <Button 
          variant="demo" 
          size="sm" 
          onClick={onSelectPreset}
        >
          Load Video Demo
        </Button>
      </div>
    </div>
  );
}
