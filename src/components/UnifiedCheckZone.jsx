import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, Video, Image as ImageIcon, CheckCircle2, ShieldCheck, Sparkles, X, ArrowRight, Link as LinkIcon, ExternalLink } from 'lucide-react';

export default function UnifiedCheckZone({
  inputContent,
  setInputContent,
  uploadedFile,
  setUploadedFile,
  claimedEntity,
  setClaimedEntity,
  onAnalyze,
  isAnalyzing,
  onSelectPreset
}) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  // Content type auto-detection logic
  const detectContentType = () => {
    if (uploadedFile) {
      if (uploadedFile.type.startsWith('video/')) {
        return {
          type: 'VIDEO',
          label: 'Video Media',
          sub: 'Routing to EfficientNet Face-Crop & Deepfake Classifier (with Grad-CAM)',
          icon: Video,
          badgeColor: 'bg-rose-50 text-rose-700 border-rose-200'
        };
      }
      if (uploadedFile.type.startsWith('image/')) {
        return {
          type: 'IMAGE',
          label: 'Screenshot / Photo Document',
          sub: 'Routing to PyTesseract OCR text extraction + Visual artifact inspection',
          icon: ImageIcon,
          badgeColor: 'bg-amber-50 text-amber-700 border-amber-200'
        };
      }
    }

    const trimmed = (inputContent || '').trim();
    if (trimmed.length > 0) {
      if (/^(https?:\/\/|www\.)/i.test(trimmed) || trimmed.includes('.com') || trimmed.includes('.xyz') || trimmed.includes('.in')) {
        return {
          type: 'PLATFORM',
          label: 'Web Platform / Domain',
          sub: 'Routing to Domain Security & SEBI Advisory Verification',
          icon: LinkIcon,
          badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200'
        };
      }
      return {
        type: 'TEXT',
        label: 'Message / Financial Pitch',
        sub: 'Routing to SEBI Guideline NLP + Registry cross-matching',
        icon: FileText,
        badgeColor: 'bg-gold-50 text-gold-800 border-gold-300'
      };
    }

    return null;
  };

  const detected = detectContentType();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const clearFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const hasContent = Boolean((inputContent && inputContent.trim()) || uploadedFile);

  return (
    <div className="luxury-card p-7 sm:p-9 bg-white relative rounded-[20px] shadow-sm border border-slate-200/80">
      {/* SEBI Value Proposition Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 pb-6 mb-6 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-100 border border-gold-500/30 text-gold-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-serif font-bold text-navy-950">Unified Content Verification Panel</h3>
            <p className="text-xs text-slate-500">
              Paste text, upload videos, or drop screenshots — auto-detected & routed automatically.
            </p>
          </div>
        </div>

        {/* Visible Core Value Proposition Copy */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cream-50 border border-gold-500/30 text-[11px] font-semibold text-gold-950 shadow-2xs">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>Every check is verified against SEBI regulations and registry data</span>
          </div>

          <a
            href="https://www.sebi.gov.in/intermediaries.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[11px] font-medium text-slate-600 hover:text-navy-950 transition"
            title="Official SEBI Registered Intermediaries Directory"
          >
            <span className="font-mono text-[10px] text-gold-700">sebi.gov.in/intermediaries.html</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>
      </div>

      {/* Main Unified Input Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative transition-all rounded-[16px] border-2 border-dashed ${
          dragActive
            ? 'border-gold-500 bg-cream-100/60'
            : uploadedFile
            ? 'border-slate-200 bg-[#FAF9F5]/70 p-4'
            : 'border-slate-200/90 hover:border-gold-500/40 bg-[#FCFBF9]'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          id="unified-media-upload"
          accept="video/*,image/*,.mp4,.mov,.avi,.png,.jpg,.jpeg,.webp"
          className="hidden"
          onChange={handleFileChange}
        />

        {uploadedFile ? (
          /* Uploaded File Selected View */
          <div className="flex items-center justify-between p-3 rounded-[12px] bg-white border border-slate-200/80 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-[10px] bg-cream-100 border border-gold-500/20 flex items-center justify-center">
                {uploadedFile.type.startsWith('video/') ? (
                  <Video className="w-6 h-6 text-rose-600" />
                ) : (
                  <ImageIcon className="w-6 h-6 text-amber-600" />
                )}
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm font-sans">{uploadedFile.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB • {uploadedFile.type || 'Media payload'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="unified-media-upload"
                className="text-xs font-semibold text-gold-700 hover:text-gold-900 cursor-pointer px-3 py-1.5 rounded-lg hover:bg-cream-100 transition"
              >
                Change File
              </label>
              <button
                type="button"
                onClick={clearFile}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                title="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Text Input Area + File Drop Callout */
          <div className="p-4 sm:p-5">
            <textarea
              rows={4}
              value={inputContent}
              onChange={(e) => setInputContent(e.target.value)}
              placeholder="Paste WhatsApp tip, Telegram stock pitch, SMS advisory, URL, or guaranteed return offer here..."
              className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none resize-none font-sans leading-relaxed"
            />

            {/* Bottom Drop Indicator */}
            <div className="pt-4 mt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              <label
                htmlFor="unified-media-upload"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] bg-cream-100 hover:bg-cream-200/80 text-navy-950 font-medium cursor-pointer border border-gold-500/20 transition shadow-2xs"
              >
                <UploadCloud className="w-4 h-4 text-gold-600" />
                <span>Upload Screenshot or Video</span>
              </label>
              <span className="text-[11px] text-slate-400">
                Drag & drop files anytime (MP4, MOV, PNG, JPG)
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Auto-Detection Status Indicator */}
      {detected && (
        <div className="mt-4 flex items-center justify-between p-3.5 rounded-[14px] bg-[#FAF9F5] border border-slate-200/80">
          <div className="flex items-center gap-3">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${detected.badgeColor}`}>
              <detected.icon className="w-3.5 h-3.5" />
              {detected.label} Detected
            </span>
            <span className="text-xs text-slate-500 hidden sm:inline">
              {detected.sub}
            </span>
          </div>
          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            Auto-Routing Active
          </span>
        </div>
      )}

      {/* Claimed Advisor / Company Search Box & Official Registry Badge */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-navy-950 uppercase tracking-wider mb-1.5">
            Claimed SEBI Intermediary / Advisor Name (Optional)
          </label>
          <input
            type="text"
            value={claimedEntity}
            onChange={(e) => setClaimedEntity(e.target.value)}
            placeholder="e.g. Ramesh Advisory, INA000017620, Kotak Securities"
            className="w-full bg-[#FAF9F5] border border-slate-200 rounded-[12px] px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-gold-500 transition"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-navy-950 uppercase tracking-wider mb-1.5">
            SEBI Regulatory Intermediaries Scope
          </label>
          <div className="p-2.5 bg-[#FAF9F5] border border-slate-200 rounded-[12px] flex items-center justify-between text-xs text-slate-600">
            <span className="truncate">Investment Advisers, RAs, Portfolio Managers</span>
            <span className="font-semibold text-gold-700 shrink-0 ml-2">4,042 Live Records</span>
          </div>
        </div>
      </div>

      {/* Action Buttons & Scenario Presets */}
      <div className="mt-7 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Preset scenario triggers */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 mr-1">Try Verified Scenarios:</span>
          <button
            type="button"
            onClick={() => onSelectPreset('advisor')}
            className="px-3 py-1.5 rounded-[10px] bg-cream-100 hover:bg-cream-200 text-[11px] font-semibold text-navy-950 border border-gold-500/20 transition"
          >
            Guaranteed 40% Return
          </button>
          <button
            type="button"
            onClick={() => onSelectPreset('telegram')}
            className="px-3 py-1.5 rounded-[10px] bg-cream-100 hover:bg-cream-200 text-[11px] font-semibold text-navy-950 border border-gold-500/20 transition"
          >
            Telegram Stock Tip
          </button>
          <button
            type="button"
            onClick={() => onSelectPreset('deepfake')}
            className="px-3 py-1.5 rounded-[10px] bg-cream-100 hover:bg-cream-200 text-[11px] font-semibold text-navy-950 border border-gold-500/20 transition"
          >
            Executive Deepfake Video
          </button>
        </div>

        {/* Submit Verification Button */}
        <button
          type="button"
          disabled={!hasContent || isAnalyzing}
          onClick={onAnalyze}
          className={`w-full sm:w-auto px-7 py-3 rounded-[14px] font-semibold text-sm tracking-wide flex items-center justify-center gap-2.5 transition-all shadow-sm ${
            !hasContent || isAnalyzing
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-navy-950 to-navy-900 hover:from-navy-900 hover:to-navy-800 text-white border border-gold-500/40 hover:shadow-luxury-hover active:scale-[0.98]'
          }`}
        >
          {isAnalyzing ? (
            <>
              <div className="w-4 h-4 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
              <span>Cross-verifying with SEBI Registry...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>Run Cross-Verification</span>
              <ArrowRight className="w-4 h-4 text-slate-300" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
