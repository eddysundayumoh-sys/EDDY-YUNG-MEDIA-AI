import React, { useState } from 'react';
import {
  Code2,
  Play,
  Copy,
  Check,
  Sparkles,
  Terminal,
  Bug,
  BookOpen,
  RefreshCw,
  Eye,
  FileCode
} from 'lucide-react';
import { audioController } from '../utils/audio';

interface CodeStudioProps {
  onGenerateCode: (prompt: string, language: string, mode: string) => Promise<any>;
  isLoading: boolean;
}

export const CodeStudio: React.FC<CodeStudioProps> = ({ onGenerateCode, isLoading }) => {
  const [prompt, setPrompt] = useState('');
  const [language, setLanguage] = useState('React / HTML');
  const [mode, setMode] = useState<'generate' | 'debug' | 'explain'>('generate');
  const [codeResult, setCodeResult] = useState<any | null>(null);
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  const languages = [
    'React / HTML',
    'Flutter',
    'React Native',
    'Python',
    'JavaScript / Node.js',
    'Java',
    'C# / .NET',
    'C++',
    'PHP',
    'SQL / PostgreSQL',
    'CSS / Tailwind'
  ];

  const starters = [
    { label: 'Flutter Dashboard', lang: 'Flutter', prompt: 'Create a responsive Flutter dashboard with glassmorphic cards, bottom navigation bar, and animated charts.' },
    { label: 'React Bento Grid', lang: 'React / HTML', prompt: '<!DOCTYPE html><html><head><script src="https://cdn.tailwindcss.com"></script></head><body class="bg-slate-950 text-white p-8"><div class="max-w-4xl mx-auto grid grid-cols-3 gap-4"><div class="col-span-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-6 rounded-3xl border border-cyan-500/30">Hero Card</div><div class="bg-slate-900 p-6 rounded-3xl border border-slate-800">Stats</div></div></body></html>' },
    { label: 'Python AI Pipeline', lang: 'Python', prompt: 'Write a Python FastAPI application that connects to Google GenAI SDK with async rate limiting and streaming responses.' },
    { label: 'SQL Analytics Query', lang: 'SQL / PostgreSQL', prompt: 'Write a complex PostgreSQL CTE query calculating monthly recurring revenue (MRR) growth and customer churn cohorts.' }
  ];

  const handleGenerate = async () => {
    if (!prompt.trim() || isLoading) return;
    audioController.playSound('generate');
    const data = await onGenerateCode(prompt, language, mode);
    if (data) {
      setCodeResult(data);
      audioController.playSound('success');
    }
  };

  const handleCopy = () => {
    if (!codeResult?.code) return;
    navigator.clipboard.writeText(codeResult.code);
    setCopied(true);
    audioController.playSound('click');
    setTimeout(() => setCopied(false), 2000);
  };

  const canPreview = language.includes('HTML') || language.includes('React') || codeResult?.code?.includes('<!DOCTYPE html');

  return (
    <div className="flex-1 overflow-y-auto bg-slate-950 p-6 text-slate-100">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2.5">
              <Code2 className="w-7 h-7 text-cyan-400" />
              <span>AI Code Architect & Studio</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Generate production-grade code, debug complex algorithms, or run interactive HTML/React live previews.
            </p>
          </div>
          <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-2xl self-start sm:self-auto">
            <button
              onClick={() => setMode('generate')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                mode === 'generate' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> Generate App
            </button>
            <button
              onClick={() => setMode('debug')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                mode === 'debug' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Bug className="w-3.5 h-3.5" /> Debug Code
            </button>
            <button
              onClick={() => setMode('explain')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                mode === 'explain' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Explain Logic
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Editor Input Controls */}
          <div className="lg:col-span-1 space-y-6 bg-slate-900/60 border border-slate-800/80 p-5 rounded-3xl backdrop-blur">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">TARGET LANGUAGE</label>
              <select
                value={language}
                onChange={e => setLanguage(e.target.value)}
                className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                {languages.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">
                {mode === 'generate' ? 'APP OR FUNCTION PROMPT' : mode === 'debug' ? 'PASTE BROKEN CODE TO DEBUG' : 'PASTE CODE TO EXPLAIN'}
              </label>
              <textarea
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder={mode === 'generate' ? "Describe the application, architecture, or algorithm you need..." : "Paste your code snippet here..."}
                rows={6}
                className="w-full p-3.5 font-mono text-xs bg-slate-900 border border-slate-800 rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition resize-none"
              />
            </div>

            {mode === 'generate' && (
              <div>
                <label className="text-[11px] font-mono text-slate-400 block mb-2 uppercase">Starter Presets</label>
                <div className="grid grid-cols-2 gap-2">
                  {starters.map((st, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setLanguage(st.lang);
                        setPrompt(st.prompt);
                      }}
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-left transition"
                    >
                      <span className="text-xs font-semibold text-slate-200 block truncate">{st.label}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{st.lang}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isLoading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-40 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Code...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Run Code Architect</span>
                </>
              )}
            </button>
          </div>

          {/* Output Code Viewer & Live Preview */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            {codeResult ? (
              <div className="space-y-4 flex-1 flex flex-col">
                {/* Actions Header */}
                <div className="flex items-center justify-between bg-slate-900 p-3.5 rounded-2xl border border-slate-800">
                  <div className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-mono font-bold text-slate-200">{codeResult.language || language} Output</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {canPreview && (
                      <button
                        onClick={() => setShowPreview(!showPreview)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                          showPreview ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        <Eye className="w-3.5 h-3.5" /> {showPreview ? 'View Code' : 'Live Preview'}
                      </button>
                    )}
                    <button
                      onClick={handleCopy}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                    </button>
                  </div>
                </div>

                {/* Explanation or Debug Notes */}
                {codeResult.explanation && (
                  <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                    <strong className="text-cyan-400 block mb-1 uppercase font-mono">Architectural Analysis</strong>
                    {codeResult.explanation}
                  </div>
                )}

                {/* Code or Live Preview Canvas */}
                <div className="flex-1 min-h-[380px] bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden relative flex flex-col">
                  {canPreview && showPreview ? (
                    <iframe
                      srcDoc={codeResult.code || prompt}
                      title="AI Studio Live Preview"
                      className="w-full h-full min-h-[400px] border-0 bg-white"
                      sandbox="allow-scripts"
                    />
                  ) : (
                    <pre className="p-4 text-xs font-mono text-cyan-300 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                      <code>{codeResult.code || JSON.stringify(codeResult, null, 2)}</code>
                    </pre>
                  )}
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[440px] bg-slate-900/60 border border-slate-800 rounded-3xl flex flex-col items-center justify-center p-8 text-center text-slate-500 space-y-3">
                <Terminal className="w-12 h-12 text-slate-600 mx-auto" />
                <h3 className="text-base font-semibold text-slate-300">Code Studio Workspace</h3>
                <p className="text-xs max-w-sm">Choose a programming language and enter a prompt on the left to write complete applications, debug syntax, or test HTML previews.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
