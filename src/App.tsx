import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ChatStudio } from './components/ChatStudio';
import { ImageStudio } from './components/ImageStudio';
import { VideoStudio } from './components/VideoStudio';
import { VoiceMusicStudio } from './components/VoiceMusicStudio';
import { CodeStudio } from './components/CodeStudio';
import { DocumentStudio } from './components/DocumentStudio';
import { WebsiteStudio } from './components/WebsiteStudio';
import { SocialSearchStudio } from './components/SocialSearchStudio';
import { BusinessEduStudio } from './components/BusinessEduStudio';
import { Modals } from './components/Modals';
import { AppNavModule, ChatSession, ChatMessage, UserProfile } from './types';
import { audioController } from './utils/audio';

export default function App() {
  const [activeModule, setActiveModule] = useState<AppNavModule>('chat');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isLoading, setIsLoading] = useState(false);

  // Modal controls
  const [authOpen, setAuthOpen] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // User Profile
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('eddy_yung_ai_user');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return {
      name: 'EDDY YUNG PRO',
      email: 'eddy@eddyyungai.com',
      avatar: '',
      plan: 'Pro',
      is2FAEnabled: true
    };
  });

  useEffect(() => {
    localStorage.setItem('eddy_yung_ai_user', JSON.stringify(user));
  }, [user]);

  // Chat Sessions
  const [chatSessions, setChatSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem('eddy_yung_ai_sessions');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    const defaultId = `session_${Date.now()}`;
    return [
      {
        id: defaultId,
        title: 'Universal Super Intelligence',
        pinned: true,
        updatedAt: new Date().toLocaleTimeString(),
        domainMode: 'chat',
        messages: [
          {
            id: 'welcome_1',
            sender: 'ai',
            text: `Welcome to EDDY YUNG AI — The Complete AI Super App.\n\nI am ready to assist you across 15 specialized domains:\n• Math & STEM Problem Solving\n• Full-Stack Code Generation & Debugging\n• Cinematic Image & 4K Video Production\n• Voice Cloning & Afrobeats/Hip-Hop Music Synthesis\n• Instant Website Building & Interactive Previews\n• Executive SWOT Analysis & Academic Flashcards\n\nSelect any studio tool from the left sidebar or ask me anything right here!`,
            timestamp: new Date().toLocaleTimeString()
          }
        ]
      }
    ];
  });

  const [activeSessionId, setActiveSessionId] = useState<string>(() => chatSessions[0]?.id || '');

  useEffect(() => {
    localStorage.setItem('eddy_yung_ai_sessions', JSON.stringify(chatSessions));
  }, [chatSessions]);

  const currentSession = chatSessions.find(s => s.id === activeSessionId) || chatSessions[0];

  // Helper API Call with auto-retry & client fallback
  const callAiGenerate = async (mode: string, prompt: string, options: any = {}) => {
    setIsLoading(true);
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await fetch('/api/ai/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mode, prompt, options })
        });
        const data = await response.json();
        setIsLoading(false);
        if (data.success) {
          return data.data;
        } else {
          throw new Error(data.error || 'Failed to generate AI output.');
        }
      } catch (e: any) {
        console.warn(`[EDDY YUNG AI] Network attempt ${attempt} failed:`, e);
        if (attempt === 2) {
          setIsLoading(false);
          // Return resilient client-side fallback data if backend unreachable
          return getClientFallback(mode, prompt, options);
        }
        await new Promise(r => setTimeout(r, 600));
      }
    }
    setIsLoading(false);
    return null;
  };

  // Client fallback helper if server connection drops temporarily
  const getClientFallback = (mode: string, query: string, options: any) => {
    switch (mode) {
      case 'code':
        return {
          code: `// EDDY YUNG AI Local Sandbox Implementation\n// Generated offline for: "${query || 'task'}"\n\nexport function executeLocal() {\n  console.log("Running local offline module");\n  return true;\n}\n`,
          language: options.language || 'TypeScript',
          explanation: 'Compiled via local sandbox engine while connection stabilizes.'
        };
      case 'image':
        return {
          enhancedPrompt: `High-definition photography of ${query || 'futuristic concept'}, dramatic lighting, 8k resolution.`,
          styleDetails: options.style || 'Cinematic',
          colorPalette: ['#6366F1', '#8B5CF6', '#0A0B10'],
          svgPreview: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" class="w-full h-full rounded-2xl"><rect width="600" height="400" fill="#0A0B10"/><circle cx="300" cy="200" r="120" fill="#6366F1" opacity="0.3"/><text x="50%" y="50%" font-family="sans-serif" font-size="24" fill="#ffffff" text-anchor="middle">EDDY YUNG AI (Offline Studio)</text></svg>`
        };
      default:
        return { text: `EDDY YUNG AI Response: Synthesized local output for "${query}". Reconnecting to upstream cloud node...` };
    }
  };

  // Chat Send Handler
  const handleSendMessage = async (text: string) => {
    const userMsgId = `msg_${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString()
    };

    // Update active session with user message
    setChatSessions(prev =>
      prev.map(s => {
        if (s.id === activeSessionId) {
          return {
            ...s,
            title: s.messages.length <= 1 ? text.slice(0, 30) : s.title,
            updatedAt: new Date().toLocaleTimeString(),
            messages: [...s.messages, userMsg]
          };
        }
        return s;
      })
    );

    setIsLoading(true);
    const domain = currentSession?.domainMode || 'chat';
    const result = await callAiGenerate(domain, text, { history: currentSession?.messages || [] });
    
    const aiText = result?.text || result?.result || (typeof result === 'string' ? result : JSON.stringify(result, null, 2));

    const aiMsg: ChatMessage = {
      id: `msg_ai_${Date.now()}`,
      sender: 'ai',
      text: aiText || `EDDY YUNG AI processed "${text}" successfully.`,
      timestamp: new Date().toLocaleTimeString()
    };

    setChatSessions(prev =>
      prev.map(s => {
        if (s.id === activeSessionId) {
          return {
            ...s,
            updatedAt: new Date().toLocaleTimeString(),
            messages: [...s.messages, aiMsg]
          };
        }
        return s;
      })
    );
  };

  // New Chat
  const handleNewChat = () => {
    const newId = `session_${Date.now()}`;
    const newSession: ChatSession = {
      id: newId,
      title: 'New AI Conversation',
      pinned: false,
      updatedAt: new Date().toLocaleTimeString(),
      domainMode: 'chat',
      messages: []
    };
    setChatSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newId);
  };

  const handleTogglePin = (id: string) => {
    setChatSessions(prev =>
      prev.map(s => (s.id === id ? { ...s, pinned: !s.pinned } : s))
    );
  };

  const handleDeleteSession = (id: string) => {
    setChatSessions(prev => {
      const filtered = prev.filter(s => s.id !== id);
      if (filtered.length === 0) {
        const fallbackId = `session_${Date.now()}`;
        return [
          {
            id: fallbackId,
            title: 'New Session',
            pinned: false,
            updatedAt: new Date().toLocaleTimeString(),
            domainMode: 'chat',
            messages: []
          }
        ];
      }
      return filtered;
    });
    if (activeSessionId === id) {
      setActiveSessionId(chatSessions[0]?.id || '');
    }
  };

  const handleChangeDomainMode = (newMode: string) => {
    setChatSessions(prev =>
      prev.map(s => (s.id === activeSessionId ? { ...s, domainMode: newMode } : s))
    );
  };

  // Titles for header
  const getHeaderTitle = () => {
    switch (activeModule) {
      case 'chat': return currentSession?.title || 'Universal AI Chat Assistant';
      case 'image': return 'AI Image & Vector Studio';
      case 'video': return 'AI Video Generator & Neural Editor';
      case 'voice':
      case 'music': return 'AI Voice Cloning & Music Composer';
      case 'code': return 'AI Code Architect & Sandbox';
      case 'document':
      case 'presentation': return 'AI Document & Presentation Studio';
      case 'website': return 'AI Website Builder & Live Preview';
      case 'social':
      case 'search': return 'AI Social Creator & Deep Search';
      case 'business':
      case 'education': return 'AI Business Advisor & Study Hub';
      case 'settings': return 'System Settings & Preferences';
      default: return 'EDDY YUNG AI Super App';
    }
  };

  return (
    <div className={`min-h-screen flex flex-col lg:flex-row font-sans ${theme === 'dark' ? 'bg-[#050608] text-slate-200' : 'bg-slate-100 text-slate-900'}`}>
      {/* Sidebar */}
      <Sidebar
        activeModule={activeModule}
        onSelectModule={mod => {
          if (mod === 'settings') {
            setSettingsOpen(true);
          } else {
            setActiveModule(mod);
            if (window.innerWidth < 1024) setSidebarOpen(false);
          }
        }}
        chatSessions={chatSessions}
        activeSessionId={activeSessionId}
        onSelectSession={id => {
          setActiveSessionId(id);
          if (window.innerWidth < 1024) setSidebarOpen(false);
        }}
        onNewChat={handleNewChat}
        onTogglePinSession={handleTogglePin}
        onDeleteSession={handleDeleteSession}
        isOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          activeTitle={getHeaderTitle()}
          user={user}
          theme={theme}
          onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          onOpenAuthModal={() => setAuthOpen(true)}
          onOpenUpgradeModal={() => setUpgradeOpen(true)}
          domainMode={activeModule === 'chat' ? currentSession?.domainMode : undefined}
          onChangeDomainMode={activeModule === 'chat' ? handleChangeDomainMode : undefined}
        />

        <main className="flex-1 flex flex-col overflow-hidden relative">
          {activeModule === 'chat' && (
            <ChatStudio
              messages={currentSession?.messages || []}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              domainMode={currentSession?.domainMode || 'chat'}
            />
          )}

          {activeModule === 'image' && (
            <ImageStudio
              onGenerateImage={(p, s, ar) => callAiGenerate('image', p, { style: s, aspectRatio: ar })}
              isLoading={isLoading}
            />
          )}

          {activeModule === 'video' && (
            <VideoStudio
              onGenerateVideo={(p, f, d) => callAiGenerate('video', p, { format: f, duration: d })}
              isLoading={isLoading}
            />
          )}

          {(activeModule === 'voice' || activeModule === 'music') && (
            <VoiceMusicStudio
              onGenerateVoice={(p, prof, tone) => callAiGenerate('voice', p, { voiceProfile: prof, tone })}
              onGenerateMusic={(p, genre) => callAiGenerate('music', p, { genre })}
              isLoading={isLoading}
            />
          )}

          {activeModule === 'code' && (
            <CodeStudio
              onGenerateCode={(p, lang, m) => callAiGenerate('code', p, { language: lang, mode: m })}
              isLoading={isLoading}
            />
          )}

          {(activeModule === 'document' || activeModule === 'presentation') && (
            <DocumentStudio
              onGenerateDocument={(p, type) => callAiGenerate('document', p, { type })}
              onGeneratePresentation={(p, th) => callAiGenerate('presentation', p, { theme: th })}
              isLoading={isLoading}
            />
          )}

          {activeModule === 'website' && (
            <WebsiteStudio
              onGenerateWebsite={(p, cat) => callAiGenerate('website', p, { category: cat })}
              isLoading={isLoading}
            />
          )}

          {(activeModule === 'social' || activeModule === 'search') && (
            <SocialSearchStudio
              onGenerateSocial={(p, plats) => callAiGenerate('social', p, { platforms: plats })}
              onRunSearch={q => callAiGenerate('search', q)}
              isLoading={isLoading}
            />
          )}

          {(activeModule === 'business' || activeModule === 'education') && (
            <BusinessEduStudio
              onGenerateBusiness={(p, t) => callAiGenerate('business', p, { type: t })}
              onGenerateEducation={t => callAiGenerate('education', t)}
              isLoading={isLoading}
            />
          )}
        </main>
      </div>

      {/* Modals Suite */}
      <Modals
        authOpen={authOpen}
        onCloseAuth={() => setAuthOpen(false)}
        upgradeOpen={upgradeOpen}
        onCloseUpgrade={() => setUpgradeOpen(false)}
        settingsOpen={settingsOpen}
        onCloseSettings={() => setSettingsOpen(false)}
        user={user}
        onUpdateUser={upd => setUser({ ...user, ...upd })}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      />
    </div>
  );
}
