import React from 'react';
import {
  MessageSquare,
  Image as ImageIcon,
  Video,
  Mic,
  Music,
  Code2,
  FileText,
  Globe,
  Presentation,
  Share2,
  Search,
  Briefcase,
  GraduationCap,
  Settings,
  Plus,
  Pin,
  Trash2,
  Sparkles,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { AppNavModule, ChatSession } from '../types';

interface SidebarProps {
  activeModule: AppNavModule;
  onSelectModule: (mod: AppNavModule) => void;
  chatSessions: ChatSession[];
  activeSessionId: string;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onTogglePinSession: (id: string) => void;
  onDeleteSession: (id: string) => void;
  isOpen: boolean;
  onToggleSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  onSelectModule,
  chatSessions,
  activeSessionId,
  onSelectSession,
  onNewChat,
  onTogglePinSession,
  onDeleteSession,
  isOpen
}) => {
  const navItems: { id: AppNavModule; label: string; icon: any; badge?: string }[] = [
    { id: 'chat', label: 'AI Chat Assistant', icon: MessageSquare, badge: 'Pro' },
    { id: 'image', label: 'AI Image Generator', icon: ImageIcon },
    { id: 'video', label: 'AI Video & Editor', icon: Video, badge: '4K' },
    { id: 'voice', label: 'AI Voice Studio', icon: Mic },
    { id: 'music', label: 'AI Music Creator', icon: Music },
    { id: 'code', label: 'AI Code Generator', icon: Code2, badge: 'Live' },
    { id: 'document', label: 'AI Document Studio', icon: FileText },
    { id: 'website', label: 'AI Website Builder', icon: Globe, badge: 'Preview' },
    { id: 'presentation', label: 'AI Presentations', icon: Presentation },
    { id: 'social', label: 'AI Social Creator', icon: Share2 },
    { id: 'search', label: 'AI Deep Search', icon: Search, badge: 'Live' },
    { id: 'business', label: 'AI Business Advisor', icon: Briefcase },
    { id: 'education', label: 'AI Education Hub', icon: GraduationCap }
  ];

  const pinnedSessions = chatSessions.filter(s => s.pinned);
  const recentSessions = chatSessions.filter(s => !s.pinned);

  return (
    <aside
      className={`fixed lg:static top-0 left-0 z-40 h-full w-64 bg-[#0A0B10] border-r border-white/10 transition-transform duration-300 flex flex-col ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      {/* Brand Header */}
      <div className="p-5 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectModule('chat')}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-bold">
            E
          </div>
          <div>
            <h1 className="font-bold text-base tracking-tight text-white uppercase leading-none">
              EDDY YUNG AI
            </h1>
            <p className="text-[10px] text-indigo-400/80 font-medium uppercase tracking-wider mt-1 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-indigo-400" /> Super App
            </p>
          </div>
        </div>
      </div>

      {/* New Chat Action */}
      <div className="p-4">
        <button
          onClick={() => {
            onNewChat();
            onSelectModule('chat');
          }}
          className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition group"
        >
          <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
          <span>New Chat Session</span>
        </button>
      </div>

      {/* Navigation Modules */}
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1 scrollbar-thin scrollbar-thumb-white/10">
        <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold px-3 mb-2">
          Core Intelligence
        </div>
        {navItems.slice(0, 6).map(item => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectModule(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition ${
                isActive
                  ? 'bg-white/5 text-white border border-white/10 font-medium'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono uppercase ${
                  isActive ? 'bg-indigo-500/20 text-indigo-300' : 'bg-white/5 text-slate-500'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        <div className="pt-4 text-[10px] uppercase tracking-widest text-slate-500 font-bold px-3 mb-2">
          Production Suite
        </div>
        {navItems.slice(6).map(item => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectModule(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition ${
                isActive
                  ? 'bg-white/5 text-white border border-white/10 font-medium'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono uppercase ${
                  isActive ? 'bg-indigo-500/20 text-indigo-300' : 'bg-white/5 text-slate-500'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Chat Sessions History */}
        {(pinnedSessions.length > 0 || recentSessions.length > 0) && (
          <div className="pt-6 space-y-2">
            {pinnedSessions.length > 0 && (
              <>
                <div className="text-[10px] uppercase tracking-widest text-indigo-400/90 font-bold px-3 flex items-center gap-1.5">
                  <Pin className="w-3 h-3 rotate-45" /> Pinned Chats
                </div>
                {pinnedSessions.map(session => (
                  <div
                    key={session.id}
                    onClick={() => {
                      onSelectSession(session.id);
                      onSelectModule('chat');
                    }}
                    className={`group flex items-center justify-between px-3 py-1.5 rounded-lg text-xs cursor-pointer transition ${
                      activeSessionId === session.id && activeModule === 'chat'
                        ? 'bg-white/10 text-white border border-white/10 font-medium'
                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="truncate max-w-[140px]">{session.title}</span>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          onTogglePinSession(session.id);
                        }}
                        className="p-1 hover:text-indigo-400"
                        title="Unpin"
                      >
                        <Pin className="w-3 h-3 fill-current" />
                      </button>
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          onDeleteSession(session.id);
                        }}
                        className="p-1 hover:text-rose-400"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}

            {recentSessions.length > 0 && (
              <>
                <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold px-3 pt-2">
                  Recent History
                </div>
                {recentSessions.slice(0, 8).map(session => (
                  <div
                    key={session.id}
                    onClick={() => {
                      onSelectSession(session.id);
                      onSelectModule('chat');
                    }}
                    className={`group flex items-center justify-between px-3 py-1.5 rounded-lg text-xs cursor-pointer transition ${
                      activeSessionId === session.id && activeModule === 'chat'
                        ? 'bg-white/10 text-white border border-white/10 font-medium'
                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="truncate max-w-[140px]">{session.title}</span>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          onTogglePinSession(session.id);
                        }}
                        className="p-1 hover:text-indigo-400"
                        title="Pin chat"
                      >
                        <Pin className="w-3 h-3" />
                      </button>
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          onDeleteSession(session.id);
                        }}
                        className="p-1 hover:text-rose-400"
                        title="Delete chat"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </div>

      {/* Plan Credits Banner + Settings Link */}
      <div className="p-4 border-t border-white/5 space-y-3">
        <div className="p-3 bg-indigo-600/10 border border-indigo-500/20 rounded-xl">
          <div className="text-xs font-semibold text-indigo-300">Pro Plan Active</div>
          <div className="text-[10px] text-indigo-400/80 mt-1">4,820 / 5,000 monthly credits</div>
          <div className="w-full bg-white/10 h-1 rounded-full mt-2 overflow-hidden">
            <div className="bg-indigo-500 h-full w-[96%]"></div>
          </div>
        </div>

        <button
          onClick={() => onSelectModule('settings')}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition ${
            activeModule === 'settings'
              ? 'bg-white/10 text-white border border-white/10 font-medium'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <div className="flex items-center gap-3">
            <Settings className="w-4 h-4" />
            <span>Settings & Preferences</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
        </button>
      </div>
    </aside>
  );
};
