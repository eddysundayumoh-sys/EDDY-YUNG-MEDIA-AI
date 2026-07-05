import React, { useState } from 'react';
import {
  Share2,
  Search,
  Sparkles,
  ExternalLink,
  Hash,
  Copy,
  Check,
  CheckCircle2,
  TrendingUp,
  RefreshCw,
  Sliders
} from 'lucide-react';
import { audioController } from '../utils/audio';

interface SocialSearchStudioProps {
  onGenerateSocial: (prompt: string, platforms: string[]) => Promise<any>;
  onRunSearch: (query: string) => Promise<any>;
  isLoading: boolean;
}

export const SocialSearchStudio: React.FC<SocialSearchStudioProps> = ({
  onGenerateSocial,
  onRunSearch,
  isLoading
}) => {
  const [activeTab, setActiveTab] = useState<'social' | 'search'>('social');

  // Social States
  const [socialPrompt, setSocialPrompt] = useState('Launch campaign for EDDY YUNG AI Super App emphasizing its 15 AI creative and coding tools.');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['Instagram', 'YouTube', 'LinkedIn', 'X']);
  const [socialResult, setSocialResult] = useState<any | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  // Search States
  const [searchQuery, setSearchQuery] = useState('Latest advancements in neural video synthesis and multimodal AI architectures 2026');
  const [searchResult, setSearchResult] = useState<any | null>(null);

  const allPlatforms = ['Instagram', 'YouTube', 'TikTok', 'LinkedIn', 'X', 'Facebook', 'Threads'];

  const togglePlatform = (p: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]
    );
  };

  const handleGenerateSocial = async () => {
    if (!socialPrompt.trim() || isLoading) return;
    audioController.playSound('generate');
    const data = await onGenerateSocial(socialPrompt, selectedPlatforms);
    if (data) {
      setSocialResult(data);
      audioController.playSound('success');
    }
  };

  const handleRunSearch = async () => {
    if (!searchQuery.trim() || isLoading) return;
    audioController.playSound('generate');
    const data = await onRunSearch(searchQuery);
    if (data) {
      setSearchResult(data);
      audioController.playSound('success');
    }
  };

  const copyText = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    audioController.playSound('click');
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-950 p-6 text-slate-100">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2.5">
              {activeTab === 'social' ? <Share2 className="w-7 h-7 text-cyan-400" /> : <Search className="w-7 h-7 text-emerald-400" />}
              <span>{activeTab === 'social' ? 'AI Social Media Creator' : 'AI Deep Search & Fact-Checking Engine'}</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              {activeTab === 'social'
                ? 'Generate viral captions, hashtags, YouTube SEO titles, and thumbnail ideas.'
                : 'Search complex topics with cited sources and verified fact summaries.'}
            </p>
          </div>
          <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-2xl self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('social')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                activeTab === 'social' ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" /> Social Creator
            </button>
            <button
              onClick={() => setActiveTab('search')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                activeTab === 'search' ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Search className="w-3.5 h-3.5" /> Deep Search Engine
            </button>
          </div>
        </div>

        {activeTab === 'social' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6 bg-slate-900/60 border border-slate-800/80 p-5 rounded-3xl backdrop-blur">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">TARGET PLATFORMS</label>
                <div className="flex flex-wrap gap-2">
                  {allPlatforms.map(p => {
                    const isSel = selectedPlatforms.includes(p);
                    return (
                      <button
                        key={p}
                        onClick={() => togglePlatform(p)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                          isSel ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm' : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">CAMPAIGN GOAL OR PRODUCT</label>
                <textarea
                  value={socialPrompt}
                  onChange={e => setSocialPrompt(e.target.value)}
                  rows={5}
                  className="w-full p-3.5 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition resize-none"
                />
              </div>

              <button
                onClick={handleGenerateSocial}
                disabled={!socialPrompt.trim() || selectedPlatforms.length === 0 || isLoading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition"
              >
                {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>Create Multi-Platform Posts</span>
              </button>
            </div>

            <div className="lg:col-span-2 space-y-4">
              {socialResult?.posts ? (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-cyan-400 uppercase font-mono">{socialResult.campaignTitle || 'Campaign Output'}</h3>
                  {socialResult.posts.map((post: any, idx: number) => (
                    <div key={idx} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 relative group">
                      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                        <span className="text-xs font-bold text-white bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full">{post.platform}</span>
                        <button
                          onClick={() => copyText(`${post.caption}\n\n${post.hashtags?.join(' ')}`, idx)}
                          className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 transition"
                        >
                          {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <p className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">{post.caption}</p>
                      {post.hashtags && (
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {post.hashtags.map((h: string, i: number) => (
                            <span key={i} className="text-xs text-cyan-400 font-mono bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
                              {h}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full min-h-[400px] bg-slate-900/60 border border-slate-800 rounded-3xl flex flex-col items-center justify-center p-8 text-center text-slate-500 space-y-3">
                  <Share2 className="w-12 h-12 text-slate-600 mx-auto" />
                  <h3 className="text-base font-semibold text-slate-300">Social Studio Workspace</h3>
                  <p className="text-xs max-w-sm">Select target platforms on the left to generate tailored captions, hashtags, and SEO metadata.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Deep Search Tab */
          <div className="space-y-6">
            <div className="max-w-3xl mx-auto flex gap-3">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleRunSearch()}
                placeholder="Ask deep search engine anything..."
                className="flex-1 p-4 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-slate-100 focus:outline-none focus:border-emerald-500 transition shadow-inner"
              />
              <button
                onClick={handleRunSearch}
                disabled={!searchQuery.trim() || isLoading}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 text-slate-950 font-bold text-sm shadow-lg flex items-center gap-2 transition"
              >
                {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                <span>Search</span>
              </button>
            </div>

            {searchResult ? (
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="p-6 rounded-3xl bg-slate-900/80 border border-emerald-500/30 space-y-4 shadow-xl">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full w-fit border border-emerald-500/20">
                    <CheckCircle2 className="w-4 h-4" /> VERIFIED FACT SYNTHESIS
                  </div>
                  <h3 className="text-lg font-bold text-white">{searchResult.query || searchQuery}</h3>
                  <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">{searchResult.summary}</p>
                </div>

                {searchResult.keyTakeaways && (
                  <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                    <span className="text-xs font-mono text-cyan-400 uppercase">Key Research Takeaways</span>
                    <ul className="space-y-2 text-xs text-slate-300">
                      {searchResult.keyTakeaways.map((t: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-center text-slate-500 space-y-2">
                <Search className="w-10 h-10 text-slate-600 mx-auto" />
                <p className="text-xs">Type a search query above to synthesize answers with verified citations.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
