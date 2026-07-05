import React, { useState } from 'react';
import {
  Globe,
  Monitor,
  Tablet,
  Smartphone,
  Copy,
  Check,
  Download,
  Sparkles,
  RefreshCw,
  Code,
  Eye
} from 'lucide-react';
import { audioController } from '../utils/audio';

interface WebsiteStudioProps {
  onGenerateWebsite: (prompt: string, type: string) => Promise<any>;
  isLoading: boolean;
}

export const WebsiteStudio: React.FC<WebsiteStudioProps> = ({ onGenerateWebsite, isLoading }) => {
  const [prompt, setPrompt] = useState('Luxury cyberpunk sushi bar in Tokyo with glowing neon menu cards, online table booking modal, and customer testimonials.');
  const [category, setCategory] = useState('Restaurant');
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [siteResult, setSiteResult] = useState<any | null>(null);
  const [copied, setCopied] = useState(false);

  const categories = [
    'Business / Agency',
    'Restaurant / Cafe',
    'E-Commerce Store',
    'Personal Portfolio',
    'Hotel & Resort',
    'Church / Non-Profit',
    'School / University',
    'Hospital & Health',
    'Travel & Tours',
    'SaaS Landing Page'
  ];

  const handleGenerate = async () => {
    if (!prompt.trim() || isLoading) return;
    audioController.playSound('generate');
    const data = await onGenerateWebsite(prompt, category);
    if (data) {
      setSiteResult(data);
      audioController.playSound('success');
    }
  };

  const handleCopyCode = () => {
    if (!siteResult?.htmlCode) return;
    navigator.clipboard.writeText(siteResult.htmlCode);
    setCopied(true);
    audioController.playSound('click');
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadHtml = () => {
    if (!siteResult?.htmlCode) return;
    audioController.playSound('click');
    const blob = new Blob([siteResult.htmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EDDY_YUNG_AI_${category.replace(/\s+/g, '_')}_Site.html`;
    a.click();
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-950 p-6 text-slate-100">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2.5">
              <Globe className="w-7 h-7 text-cyan-400" />
              <span>AI Website Builder</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Create complete single-page responsive websites with Tailwind styling from a single text prompt.
            </p>
          </div>
          {siteResult && (
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-1.5 rounded-2xl">
              <button
                onClick={() => setDevice('desktop')}
                className={`p-2 rounded-xl transition ${device === 'desktop' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                title="Desktop View"
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDevice('tablet')}
                className={`p-2 rounded-xl transition ${device === 'tablet' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                title="Tablet View (768px)"
              >
                <Tablet className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDevice('mobile')}
                className={`p-2 rounded-xl transition ${device === 'mobile' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                title="Mobile View (375px)"
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Controls */}
          <div className="lg:col-span-1 space-y-6 bg-slate-900/60 border border-slate-800/80 p-5 rounded-3xl backdrop-blur">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">CATEGORY</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">WEBSITE DESCRIPTION & FEATURES</label>
              <textarea
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                rows={6}
                className="w-full p-3.5 bg-slate-900 border border-slate-800 rounded-2xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition resize-none"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isLoading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-40 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Site...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Website</span>
                </>
              )}
            </button>

            {siteResult && (
              <div className="pt-4 border-t border-slate-800 space-y-2">
                <span className="text-[10px] font-mono text-cyan-400 uppercase">Features Included</span>
                <div className="flex flex-wrap gap-1">
                  {siteResult.features?.map((f: string, idx: number) => (
                    <span key={idx} className="text-[11px] px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                      ✓ {f}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Iframe Live Preview / Code View */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            {siteResult ? (
              <div className="space-y-4 flex-1 flex flex-col">
                <div className="flex items-center justify-between bg-slate-900 p-3.5 rounded-2xl border border-slate-800">
                  <span className="text-xs font-mono font-bold text-cyan-400 truncate max-w-sm">
                    {siteResult.title || `${category} Preview`}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setViewMode(viewMode === 'preview' ? 'code' : 'preview')}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      {viewMode === 'preview' ? <Code className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{viewMode === 'preview' ? 'Inspect HTML' : 'Live Preview'}</span>
                    </button>
                    <button
                      onClick={handleCopyCode}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied HTML!' : 'Copy Code'}</span>
                    </button>
                    <button
                      onClick={downloadHtml}
                      className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download .HTML</span>
                    </button>
                  </div>
                </div>

                <div className="flex-1 min-h-[550px] bg-slate-950 rounded-3xl border border-slate-800 flex items-center justify-center p-4 overflow-auto">
                  {viewMode === 'preview' ? (
                    <div
                      className={`h-full bg-white rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 border border-slate-700 ${
                        device === 'desktop' ? 'w-full' : device === 'tablet' ? 'w-[768px]' : 'w-[375px]'
                      }`}
                    >
                      <iframe
                        srcDoc={siteResult.htmlCode}
                        title="EDDY YUNG AI Website Preview"
                        className="w-full h-full border-0"
                        sandbox="allow-scripts"
                      />
                    </div>
                  ) : (
                    <pre className="w-full h-full p-6 text-xs font-mono text-cyan-300 overflow-auto whitespace-pre-wrap">
                      <code>{siteResult.htmlCode}</code>
                    </pre>
                  )}
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[500px] bg-slate-900/60 border border-slate-800 rounded-3xl flex flex-col items-center justify-center p-8 text-center text-slate-500 space-y-3">
                <Globe className="w-16 h-16 text-slate-600 mx-auto animate-pulse" />
                <h3 className="text-base font-semibold text-slate-300">Website Studio Sandbox</h3>
                <p className="text-xs max-w-sm">Choose a category and describe your ideal website. EDDY YUNG AI will generate fully styled HTML+Tailwind code and display a live interactive preview.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
