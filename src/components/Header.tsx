import React from 'react';
import {
  Menu,
  Sparkles,
  Zap,
  Moon,
  Sun,
  ShieldCheck,
  Cpu,
  LogOut,
  UserCheck
} from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  onToggleSidebar: () => void;
  activeTitle: string;
  user: UserProfile;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenAuthModal: () => void;
  onOpenUpgradeModal: () => void;
  domainMode?: string;
  onChangeDomainMode?: (mode: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
  activeTitle,
  user,
  theme,
  onToggleTheme,
  onOpenAuthModal,
  onOpenUpgradeModal,
  domainMode,
  onChangeDomainMode
}) => {
  const domains = [
    { id: 'chat', label: 'Universal AI' },
    { id: 'math', label: 'Mathematics Solver' },
    { id: 'coding', label: 'Code Architect' },
    { id: 'writing', label: 'Copywriting & Email' },
    { id: 'business', label: 'Business Strategy' },
    { id: 'translate', label: 'Multilingual Translator' },
    { id: 'grammar', label: 'Grammar Correction' },
    { id: 'legal', label: 'Legal Drafts Advisor' },
    { id: 'travel', label: 'Global Travel Planner' },
    { id: 'health', label: 'Health Info Assistant' },
    { id: 'education', label: 'Academic Tutor' }
  ];

  return (
    <header className="h-16 px-6 lg:px-8 border-b border-white/5 bg-[#050608]/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-30">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-3">
          <h2 className="text-base font-semibold text-white hidden sm:block tracking-tight">
            {activeTitle}
          </h2>
          {onChangeDomainMode && (
            <div className="flex items-center gap-2 ml-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400">Domain:</span>
              <select
                value={domainMode || 'chat'}
                onChange={e => onChangeDomainMode(e.target.value)}
                className="bg-transparent text-xs text-slate-200 font-medium focus:outline-none cursor-pointer"
              >
                {domains.map(d => (
                  <option key={d.id} value={d.id} className="bg-[#0A0B10] text-slate-200">
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* System Status: Optimized */}
        <div className="hidden md:flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs">
          <span className="text-slate-400">System Status:</span>
          <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> Optimized
          </span>
        </div>

        {/* Upgrade Plan Button */}
        <button
          onClick={onOpenUpgradeModal}
          className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 hover:bg-white/10 text-indigo-300 text-xs font-medium flex items-center gap-1.5 shadow-sm transition"
        >
          <Zap className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400/20" />
          <span>{user.plan === 'Free' ? 'Upgrade Pro' : `${user.plan} Plan`}</span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition"
          title="Toggle Light/Dark Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
        </button>

        {/* User Auth Trigger */}
        <button
          onClick={onOpenAuthModal}
          className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-white/20 transition"
        >
          <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            {user.name.charAt(0)}
          </div>
          <span className="text-xs text-slate-200 font-medium hidden sm:block max-w-[100px] truncate">
            {user.name}
          </span>
        </button>
      </div>
    </header>
  );
};
