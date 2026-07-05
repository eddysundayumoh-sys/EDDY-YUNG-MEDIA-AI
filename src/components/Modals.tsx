import React, { useState } from 'react';
import {
  X,
  Shield,
  Zap,
  Check,
  Key,
  Download,
  Trash2,
  Lock,
  Globe,
  Sliders,
  Bell,
  CheckCircle2,
  CreditCard
} from 'lucide-react';
import { UserProfile } from '../types';
import { audioController } from '../utils/audio';

interface ModalsProps {
  authOpen: boolean;
  onCloseAuth: () => void;
  upgradeOpen: boolean;
  onCloseUpgrade: () => void;
  settingsOpen: boolean;
  onCloseSettings: () => void;
  user: UserProfile;
  onUpdateUser: (updated: Partial<UserProfile>) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Modals: React.FC<ModalsProps> = ({
  authOpen,
  onCloseAuth,
  upgradeOpen,
  onCloseUpgrade,
  settingsOpen,
  onCloseSettings,
  user,
  onUpdateUser,
  theme,
  onToggleTheme
}) => {
  // Auth states
  const [email, setEmail] = useState('');
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [authStep, setAuthStep] = useState<'provider' | '2fa'>('provider');

  // Settings states
  const [apiKeyInput, setApiKeyInput] = useState(user.apiKey || '');
  const [language, setLanguage] = useState('English (US)');
  const [voiceQuality, setVoiceQuality] = useState('Lossless 24-bit 48kHz');
  const [videoQuality, setVideoQuality] = useState('4K Ultra HD 60fps');

  // Checkout simulation
  const [checkoutPlan, setCheckoutPlan] = useState<string | null>(null);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const handleLoginProvider = (provider: string) => {
    audioController.playSound('click');
    setAuthStep('2fa');
  };

  const handleVerify2FA = () => {
    audioController.playSound('success');
    onUpdateUser({
      name: email ? email.split('@')[0].toUpperCase() : 'EDDY YUNG PRO USER',
      email: email || 'user@eddyyungai.com',
      is2FAEnabled: true
    });
    setAuthStep('provider');
    onCloseAuth();
  };

  const handleSimulatePayment = (planName: any) => {
    setCheckoutPlan(planName);
    audioController.playSound('generate');
    setTimeout(() => {
      onUpdateUser({ plan: planName });
      setCheckoutComplete(true);
      audioController.playSound('success');
      setTimeout(() => {
        setCheckoutComplete(false);
        setCheckoutPlan(null);
        onCloseUpgrade();
      }, 2000);
    }, 1500);
  };

  const exportData = () => {
    audioController.playSound('click');
    const dataStr = JSON.stringify({ user, exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EDDY_YUNG_AI_DATA_EXPORT_${Date.now()}.json`;
    a.click();
  };

  return (
    <>
      {/* Auth Modal */}
      {authOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button onClick={onCloseAuth} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center mx-auto mb-3 shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-slate-100">Sign in to EDDY YUNG AI</h3>
              <p className="text-xs text-slate-400 mt-1">End-to-end encrypted neural workspace</p>
            </div>

            {authStep === 'provider' ? (
              <div className="space-y-3">
                {['Google', 'Apple', 'Microsoft', 'Facebook'].map(provider => (
                  <button
                    key={provider}
                    onClick={() => handleLoginProvider(provider)}
                    className="w-full py-3 px-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 transition"
                  >
                    <span>Continue with {provider}</span>
                  </button>
                ))}

                <div className="relative my-4 text-center">
                  <span className="bg-slate-900 px-3 text-[10px] font-mono text-slate-500 uppercase">Or Email / Phone</span>
                </div>

                <input
                  type="email"
                  placeholder="name@company.com or +1 800..."
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
                <button
                  onClick={() => handleLoginProvider('Email')}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-bold text-xs text-white shadow-md transition"
                >
                  Request 2FA Security Code
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-center">
                <p className="text-xs text-slate-300">
                  We sent a 2FA verification token to your secure device. Enter code below:
                </p>
                <input
                  type="text"
                  placeholder="e.g. 849201"
                  value={twoFactorCode}
                  onChange={e => setTwoFactorCode(e.target.value)}
                  className="w-full p-3 text-center tracking-widest text-lg font-mono bg-slate-950 border border-slate-800 rounded-xl text-cyan-400 focus:outline-none"
                />
                <button
                  onClick={handleVerify2FA}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 font-bold text-xs text-slate-950 shadow-md"
                >
                  Verify & Unlock Workspace
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Subscription Modal */}
      {upgradeOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-4xl shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button onClick={onCloseUpgrade} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-8">
              <span className="text-[10px] font-mono bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full uppercase">
                EDDY YUNG AI SUBSCRIPTION SUITE
              </span>
              <h3 className="text-2xl font-extrabold text-slate-100 mt-2">Unlock Unlimited Super Intelligence</h3>
              <p className="text-xs text-slate-400 mt-1">Stripe & PayPal encrypted billing</p>
            </div>

            {checkoutComplete ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="text-xl font-bold text-white">Subscription Upgraded Successfully!</h4>
                <p className="text-xs text-slate-300">Welcome to EDDY YUNG AI {user.plan} Tier.</p>
              </div>
            ) : checkoutPlan ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin mx-auto" />
                <h4 className="text-base font-bold text-white">Processing Stripe / PayPal Checkout...</h4>
                <p className="text-xs text-slate-400">Activating neural bandwidth for {checkoutPlan} Plan.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { name: 'Free', price: '$0', desc: 'Core 15 models & standard speed', active: user.plan === 'Free' },
                  { name: 'Pro', price: '$19', desc: '4K video, voice clone, priority speed', active: user.plan === 'Pro', popular: true },
                  { name: 'Business', price: '$49', desc: 'Team collaboration, custom API keys', active: user.plan === 'Business' },
                  { name: 'Enterprise', price: 'Custom', desc: 'Dedicated cloud container & SLA', active: user.plan === 'Enterprise' }
                ].map(plan => (
                  <div
                    key={plan.name}
                    className={`p-5 rounded-2xl border flex flex-col justify-between transition relative ${
                      plan.popular ? 'bg-gradient-to-b from-amber-500/10 to-slate-900 border-amber-500/50 shadow-xl' : 'bg-slate-950 border-slate-800'
                    }`}
                  >
                    {plan.popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase font-mono">
                        Most Popular
                      </span>
                    )}
                    <div>
                      <h4 className="font-bold text-base text-slate-100">{plan.name} Plan</h4>
                      <p className="text-2xl font-extrabold text-white my-2">{plan.price}<span className="text-xs font-normal text-slate-400">/mo</span></p>
                      <p className="text-xs text-slate-400 leading-relaxed mb-4">{plan.desc}</p>
                    </div>
                    <button
                      onClick={() => handleSimulatePayment(plan.name)}
                      disabled={plan.active}
                      className={`w-full py-2.5 rounded-xl font-bold text-xs transition ${
                        plan.active ? 'bg-slate-800 text-slate-400 cursor-default' : 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 hover:scale-105'
                      }`}
                    >
                      {plan.active ? 'Current Plan' : `Upgrade to ${plan.name}`}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-2xl shadow-2xl relative max-h-[85vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <Sliders className="w-5 h-5 text-cyan-400" /> System Settings & Preferences
              </h3>
              <button onClick={onCloseSettings} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div>
                <label className="font-semibold text-slate-300 block mb-1">UI LANGUAGE</label>
                <select value={language} onChange={e => setLanguage(e.target.value)} className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200">
                  <option>English (US)</option>
                  <option>French (Français)</option>
                  <option>Spanish (Español)</option>
                  <option>Mandarin (中文)</option>
                  <option>Japanese (日本語)</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-300 block mb-1">APPEARANCE THEME</label>
                <button
                  onClick={onToggleTheme}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-left flex items-center justify-between"
                >
                  <span>{theme === 'dark' ? 'Obsidian Cyber Dark' : 'Pure Light Mode'}</span>
                  <span className="text-cyan-400 font-mono text-[10px]">Toggle</span>
                </button>
              </div>

              <div>
                <label className="font-semibold text-slate-300 block mb-1">VOICE RENDER QUALITY</label>
                <select value={voiceQuality} onChange={e => setVoiceQuality(e.target.value)} className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200">
                  <option>Lossless 24-bit 48kHz</option>
                  <option>High Definition 320kbps MP3</option>
                  <option>Bandwidth Saver 128kbps</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-300 block mb-1">VIDEO EXPORT RESOLUTION</label>
                <select value={videoQuality} onChange={e => setVideoQuality(e.target.value)} className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200">
                  <option>4K Ultra HD 60fps</option>
                  <option>1080p Full HD 60fps</option>
                  <option>720p Social Mobile 30fps</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Data Privacy & Portability</h4>
                  <p className="text-[11px] text-slate-400">Download all your chats, blueprints, and code configs.</p>
                </div>
                <button onClick={exportData} className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 transition">
                  <Download className="w-3.5 h-3.5" /> Export Data JSON
                </button>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                <div>
                  <h4 className="text-xs font-bold text-rose-400">Account Deletion</h4>
                  <p className="text-[11px] text-slate-400">Permanently erase profile and neural session logs.</p>
                </div>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to delete your account? This action is irreversible.')) {
                      alert('Account and encrypted neural cache cleared successfully.');
                      onCloseSettings();
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30 text-xs font-semibold transition"
                >
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
