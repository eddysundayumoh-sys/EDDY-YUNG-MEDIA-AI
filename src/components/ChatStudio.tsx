import React, { useState } from 'react';
import {
  Send,
  Sparkles,
  Copy,
  Check,
  Volume2,
  RefreshCw,
  Search,
  BookOpen,
  Calculator,
  Code,
  Mail,
  Briefcase,
  Languages,
  ShieldAlert,
  GraduationCap
} from 'lucide-react';
import { ChatMessage } from '../types';
import { audioController } from '../utils/audio';

interface ChatStudioProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  domainMode: string;
}

export const ChatStudio: React.FC<ChatStudioProps> = ({
  messages,
  onSendMessage,
  isLoading,
  domainMode
}) => {
  const [input, setInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const starters = [
    { label: 'Solve Complex Math', prompt: 'Solve the integral of x^2 * e^(2x) dx step-by-step with explanation.', icon: Calculator, domain: 'math' },
    { label: 'Write Code App', prompt: 'Create a Flutter login screen with Google Auth and Glassmorphic UI styling.', icon: Code, domain: 'coding' },
    { label: 'Draft Executive Email', prompt: 'Write a persuasive email introducing our AI workflow automation suite to Fortune 500 CEOs.', icon: Mail, domain: 'writing' },
    { label: 'Translate & Polish', prompt: 'Translate "Welcome to EDDY YUNG AI, the future of super intelligence" into French, Mandarin, Japanese, and Spanish.', icon: Languages, domain: 'translate' },
    { label: 'Create Business Plan', prompt: 'Generate an executive summary and financial SWOT analysis for a next-gen AI cloud storage startup.', icon: Briefcase, domain: 'business' },
    { label: 'Academic Explanation', prompt: 'Explain how Transformers and Attention mechanisms work in Large Language Models for a university student.', icon: GraduationCap, domain: 'education' }
  ];

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    audioController.playSound('click');
    onSendMessage(input.trim());
    setInput('');
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    audioController.playSound('click');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeak = (text: string) => {
    audioController.playSound('click');
    audioController.speakText(text);
  };

  const filteredMessages = searchQuery.trim()
    ? messages.filter(m => m.text.toLowerCase().includes(searchQuery.toLowerCase()))
    : messages;

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-4rem)] bg-[#050608] text-slate-200 overflow-hidden">
      {/* Top filter / search inside chat */}
      <div className="px-6 py-2.5 border-b border-white/5 bg-[#0A0B10] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>Active Domain: <strong className="text-indigo-300 uppercase font-semibold">{domainMode}</strong></span>
        </div>
        {messages.length > 0 && (
          <div className="relative w-64">
            <Search className="w-3.5 h-3.5 absolute left-3.5 top-2.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search inside conversation..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all"
            />
          </div>
        )}
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-thin scrollbar-thumb-white/10">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col justify-center max-w-4xl mx-auto px-4">
            <div className="mb-8 text-center sm:text-left">
              <h2 className="text-3xl font-light text-white">
                Welcome to <span className="font-semibold">EDDY YUNG AI</span>.
              </h2>
              <p className="text-slate-500 mt-2 text-sm">
                Your AI workspace is ready. Choose an intelligent action below or start typing in the console.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
              {starters.map((starter, idx) => {
                const Icon = starter.icon;
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      audioController.playSound('click');
                      onSendMessage(starter.prompt);
                    }}
                    className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/50 hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-11 w-11 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-white font-medium text-sm mb-1.5 group-hover:text-indigo-300 transition">
                        {starter.label}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                        {starter.prompt}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          filteredMessages.map(msg => (
            <div
              key={msg.id}
              className={`flex gap-4 max-w-4xl mx-auto ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-500/20">
                  <Sparkles className="w-4 h-4" />
                </div>
              )}

              <div
                className={`p-5 rounded-2xl max-w-[85%] text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-none shadow-lg shadow-indigo-600/20'
                    : 'bg-[#0A0B10] border border-white/10 text-slate-200 rounded-bl-none shadow-xl'
                }`}
              >
                <div className="whitespace-pre-wrap font-sans">{msg.text}</div>

                {msg.sender === 'ai' && (
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                      EDDY YUNG INTELLIGENCE CORE • {msg.timestamp}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleSpeak(msg.text)}
                        className="p-1 hover:text-indigo-400 transition"
                        title="Read aloud"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleCopy(msg.text, msg.id)}
                        className="p-1 hover:text-indigo-400 transition flex items-center gap-1"
                        title="Copy text"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {isLoading && (
          <div className="flex gap-4 max-w-4xl mx-auto justify-start animate-pulse">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="p-4 rounded-2xl bg-[#0A0B10] border border-white/10 text-slate-400 text-xs flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
              <span>EDDY YUNG AI is synthesizing executive reasoning...</span>
            </div>
          </div>
        )}
      </div>

      {/* Active Console / Prompt Bar */}
      <div className="p-6 bg-[#050608]">
        <div className="max-w-4xl mx-auto">
          <div className="relative flex flex-col p-4 bg-[#0A0B10] border border-white/10 rounded-2xl shadow-2xl">
            <div className="flex gap-2 mb-3">
              <span className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-slate-400 font-mono">Vision Enabled</span>
              <span className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-slate-400 font-mono">Web Research: ON</span>
              <span className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-indigo-400 font-mono uppercase">{domainMode} Core</span>
            </div>
            <div className="flex items-end gap-4">
              <div className="flex-1">
                <textarea
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={`Message EDDY YUNG AI... (Press Enter to generate in ${domainMode} mode)`}
                  rows={2}
                  className="w-full bg-transparent border-none resize-none text-white placeholder-slate-500 focus:outline-none py-1 text-sm leading-relaxed"
                />
              </div>
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="h-10 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-medium text-sm transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20 shrink-0"
              >
                <span>Generate</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex justify-center mt-3">
            <p className="text-[10px] text-slate-600 uppercase tracking-widest">Secure P2P Encrypted Session</p>
          </div>
        </div>
      </div>
    </div>
  );
};
