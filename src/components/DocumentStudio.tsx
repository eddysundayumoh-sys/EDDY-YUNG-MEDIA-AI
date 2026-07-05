import React, { useState } from 'react';
import {
  FileText,
  Presentation,
  Download,
  Printer,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Check,
  RefreshCw,
  Eye
} from 'lucide-react';
import { audioController } from '../utils/audio';

interface DocumentStudioProps {
  onGenerateDocument: (prompt: string, type: string) => Promise<any>;
  onGeneratePresentation: (prompt: string, theme: string) => Promise<any>;
  isLoading: boolean;
}

export const DocumentStudio: React.FC<DocumentStudioProps> = ({
  onGenerateDocument,
  onGeneratePresentation,
  isLoading
}) => {
  const [activeTab, setActiveTab] = useState<'doc' | 'deck'>('doc');

  // Document States
  const [docPrompt, setDocPrompt] = useState('Executive service agreement between EDDY YUNG AI and Global Client for enterprise neural network deployments.');
  const [docType, setDocType] = useState('Contract');
  const [docResult, setDocResult] = useState<any | null>(null);

  // Presentation States
  const [deckPrompt, setDeckPrompt] = useState('Investor Pitch Deck for EDDY YUNG AI Super App highlighting multimodal synthesis, 15 core features, and enterprise security.');
  const [theme, setTheme] = useState('Cyber Obsidian Glass');
  const [deckResult, setDeckResult] = useState<any | null>(null);
  const [currentSlideIdx, setCurrentSlideIdx] = useState(0);

  const docTypes = ['Contract', 'Business Proposal', 'Resume / CV', 'Invoice Template', 'Executive Report', 'Formal Letter'];
  const themes = ['Cyber Obsidian Glass', 'Minimalist Corporate', 'Vibrant Startup', 'Editorial Slate'];

  const handleGenerateDoc = async () => {
    if (!docPrompt.trim() || isLoading) return;
    audioController.playSound('generate');
    const data = await onGenerateDocument(docPrompt, docType);
    if (data) {
      setDocResult(data);
      audioController.playSound('success');
    }
  };

  const handleGenerateDeck = async () => {
    if (!deckPrompt.trim() || isLoading) return;
    audioController.playSound('generate');
    const data = await onGeneratePresentation(deckPrompt, theme);
    if (data) {
      setDeckResult(data);
      setCurrentSlideIdx(0);
      audioController.playSound('success');
    }
  };

  const downloadHtmlDoc = () => {
    if (!docResult) return;
    audioController.playSound('click');
    const htmlContent = `<!DOCTYPE html><html><head><title>${docResult.title || docType}</title><style>body{font-family:sans-serif;line-height:1.6;padding:40px;color:#1e293b;max-width:800px;margin:auto}</style></head><body><h1>${docResult.title || docType}</h1><div>${docResult.contentMarkdown || JSON.stringify(docResult)}</div></body></html>`;
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EDDY_YUNG_AI_${docType.replace(/\s+/g, '_')}.html`;
    a.click();
  };

  const currentSlide = deckResult?.slides?.[currentSlideIdx];

  return (
    <div className="flex-1 overflow-y-auto bg-slate-950 p-6 text-slate-100">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2.5">
              {activeTab === 'doc' ? <FileText className="w-7 h-7 text-cyan-400" /> : <Presentation className="w-7 h-7 text-indigo-400" />}
              <span>{activeTab === 'doc' ? 'AI Document Studio' : 'AI Presentation Generator'}</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              {activeTab === 'doc'
                ? 'Generate structured PDF, Word, Contracts, Proposals, and Invoices.'
                : 'Build professional multi-slide decks with speaker notes and themes.'}
            </p>
          </div>
          <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-2xl self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('doc')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                activeTab === 'doc' ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> Documents
            </button>
            <button
              onClick={() => setActiveTab('deck')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                activeTab === 'deck' ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Presentation className="w-3.5 h-3.5" /> Presentations
            </button>
          </div>
        </div>

        {activeTab === 'doc' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6 bg-slate-900/60 border border-slate-800/80 p-5 rounded-3xl backdrop-blur">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">DOCUMENT TYPE</label>
                <div className="grid grid-cols-2 gap-2">
                  {docTypes.map(t => (
                    <button
                      key={t}
                      onClick={() => setDocType(t)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium transition text-left ${
                        docType === t ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm' : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">DOCUMENT PROMPT & PARAMETERS</label>
                <textarea
                  value={docPrompt}
                  onChange={e => setDocPrompt(e.target.value)}
                  rows={5}
                  className="w-full p-3.5 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition resize-none"
                />
              </div>

              <button
                onClick={handleGenerateDoc}
                disabled={isLoading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition"
              >
                {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>Generate {docType}</span>
              </button>
            </div>

            {/* Document Preview */}
            <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
              {docResult ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <h3 className="font-bold text-base text-slate-100">{docResult.title || docType}</h3>
                    <div className="flex gap-2">
                      <button onClick={downloadHtmlDoc} className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition">
                        <Download className="w-3.5 h-3.5" /> Download HTML/DOC
                      </button>
                    </div>
                  </div>
                  <div className="p-6 rounded-2xl bg-white text-slate-900 font-serif text-sm leading-relaxed max-h-[500px] overflow-y-auto shadow-2xl">
                    <div className="whitespace-pre-wrap">{docResult.contentMarkdown || JSON.stringify(docResult, null, 2)}</div>
                  </div>
                </div>
              ) : (
                <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center text-slate-500 space-y-3">
                  <FileText className="w-12 h-12 text-slate-600 mx-auto" />
                  <h3 className="text-base font-semibold text-slate-300">Document Canvas Ready</h3>
                  <p className="text-xs max-w-sm">Select a document type and describe key clauses or details to generate clean printable layouts.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Presentation Tab */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6 bg-slate-900/60 border border-slate-800/80 p-5 rounded-3xl backdrop-blur">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">PRESENTATION PROMPT</label>
                <textarea
                  value={deckPrompt}
                  onChange={e => setDeckPrompt(e.target.value)}
                  rows={5}
                  className="w-full p-3.5 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">VISUAL THEME</label>
                <select value={theme} onChange={e => setTheme(e.target.value)} className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200">
                  {themes.map(th => <option key={th}>{th}</option>)}
                </select>
              </div>

              <button
                onClick={handleGenerateDeck}
                disabled={isLoading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition"
              >
                {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>Build Slide Deck</span>
              </button>
            </div>

            {/* Deck Viewer */}
            <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
              {deckResult && currentSlide ? (
                <div className="space-y-6">
                  {/* Slide Navigator */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <span className="text-xs font-mono text-indigo-400 uppercase">{deckResult.deckTitle}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-slate-300">
                        Slide {currentSlideIdx + 1} / {deckResult.slides.length}
                      </span>
                      <div className="flex gap-1">
                        <button
                          onClick={() => setCurrentSlideIdx(Math.max(0, currentSlideIdx - 1))}
                          disabled={currentSlideIdx === 0}
                          className="p-1.5 rounded-lg bg-slate-800 disabled:opacity-30 hover:bg-slate-700"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setCurrentSlideIdx(Math.min(deckResult.slides.length - 1, currentSlideIdx + 1))}
                          disabled={currentSlideIdx === deckResult.slides.length - 1}
                          className="p-1.5 rounded-lg bg-slate-800 disabled:opacity-30 hover:bg-slate-700"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Active Slide Card */}
                  <div className="min-h-[320px] p-8 rounded-3xl bg-gradient-to-tr from-slate-950 via-indigo-950/40 to-slate-900 border border-indigo-500/30 flex flex-col justify-center space-y-6 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl" />
                    <h2 className="text-3xl font-extrabold text-white tracking-tight">{currentSlide.title}</h2>
                    {currentSlide.bullets && (
                      <ul className="space-y-3 text-slate-300 text-sm">
                        {currentSlide.bullets.map((b: string, i: number) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Speaker Notes */}
                  {currentSlide.speakerNotes && (
                    <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                      <span className="text-[10px] font-mono text-indigo-400 uppercase block mb-1">Speaker Notes</span>
                      <p className="text-xs text-slate-400 italic leading-relaxed">{currentSlide.speakerNotes}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center text-slate-500 space-y-3">
                  <Presentation className="w-12 h-12 text-slate-600 mx-auto" />
                  <h3 className="text-base font-semibold text-slate-300">Presentation Studio</h3>
                  <p className="text-xs max-w-sm">Enter a topic to generate structured slides, bullet points, and presenter notes.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
