import React, { useState } from 'react';
import {
  Mic,
  Music,
  Play,
  Square,
  Download,
  Sliders,
  Sparkles,
  Volume2,
  Headphones,
  RefreshCw,
  Check
} from 'lucide-react';
import { audioController } from '../utils/audio';

interface VoiceMusicStudioProps {
  onGenerateVoice: (prompt: string, profile: string, tone: string) => Promise<any>;
  onGenerateMusic: (prompt: string, genre: string) => Promise<any>;
  isLoading: boolean;
}

export const VoiceMusicStudio: React.FC<VoiceMusicStudioProps> = ({
  onGenerateVoice,
  onGenerateMusic,
  isLoading
}) => {
  const [activeTab, setActiveTab] = useState<'voice' | 'music'>('voice');

  // Voice States
  const [voiceText, setVoiceText] = useState('Welcome to EDDY YUNG AI. Experience next-generation voice cloning and real-time audio intelligence.');
  const [voiceProfile, setVoiceProfile] = useState('American Female');
  const [tone, setTone] = useState('Professional & Warm');
  const [speed, setSpeed] = useState(1.0);
  const [pitch, setPitch] = useState(1.0);
  const [voiceResult, setVoiceResult] = useState<any | null>(null);
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);

  // Music States
  const [musicPrompt, setMusicPrompt] = useState('Uplifting sunset festival anthem with rhythmic synth arpeggios and deep bassline.');
  const [genre, setGenre] = useState('Afrobeats');
  const [musicResult, setMusicResult] = useState<any | null>(null);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  const voiceProfiles = [
    'American Female',
    'American Male',
    'British Female',
    'British Male',
    'African Accent Male',
    'African Accent Female',
    'Indian English Female',
    'Australian Male',
    'Child Expressive'
  ];

  const tones = ['Professional & Warm', 'Excited & Enthusiastic', 'Calm & Meditative', 'Dramatic Narrative', 'Friendly & Conversational', 'Authoritative Executive'];

  const genres = ['Afrobeats', 'Hip Hop', 'Gospel', 'Lo-fi Chill', 'Cinematic Score', 'Classical Piano', 'Motivational Anthem'];

  const handleGenerateVoice = async () => {
    if (!voiceText.trim() || isLoading) return;
    audioController.playSound('generate');
    const data = await onGenerateVoice(voiceText, voiceProfile, tone);
    if (data) {
      setVoiceResult(data);
      audioController.playSound('success');
    }
  };

  const handlePlayVoice = () => {
    setIsPlayingVoice(true);
    audioController.speakText(voiceText, voiceProfile, speed, pitch);
    setTimeout(() => setIsPlayingVoice(false), 5000);
  };

  const handleStopVoice = () => {
    audioController.stopSpeech();
    setIsPlayingVoice(false);
  };

  const handleGenerateMusic = async () => {
    if (!musicPrompt.trim() || isLoading) return;
    audioController.playSound('generate');
    const data = await onGenerateMusic(musicPrompt, genre);
    if (data) {
      setMusicResult(data);
      audioController.playSound('success');
    }
  };

  const handlePlayMusicPreview = () => {
    setIsPlayingMusic(true);
    audioController.playMusicPreview(genre);
    setTimeout(() => setIsPlayingMusic(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-950 p-6 text-slate-100">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2.5">
              {activeTab === 'voice' ? <Mic className="w-7 h-7 text-cyan-400" /> : <Music className="w-7 h-7 text-indigo-400" />}
              <span>{activeTab === 'voice' ? 'AI Voice Studio' : 'AI Music Creator'}</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              {activeTab === 'voice'
                ? 'Generate realistic speech, voice clones, and multi-accent vocal narration.'
                : 'Compose full instrumentals, Afrobeats, Gospel, and Cinematic soundtracks.'}
            </p>
          </div>
          <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-2xl self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('voice')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                activeTab === 'voice'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Mic className="w-3.5 h-3.5" /> Voice Studio
            </button>
            <button
              onClick={() => setActiveTab('music')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                activeTab === 'music'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Music className="w-3.5 h-3.5" /> Music Creator
            </button>
          </div>
        </div>

        {activeTab === 'voice' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Controls */}
            <div className="lg:col-span-1 space-y-6 bg-slate-900/60 border border-slate-800/80 p-5 rounded-3xl backdrop-blur">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">VOICEOVER SCRIPT</label>
                <textarea
                  value={voiceText}
                  onChange={e => setVoiceText(e.target.value)}
                  rows={4}
                  className="w-full p-3.5 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">VOICE PROFILE & ACCENT</label>
                <select
                  value={voiceProfile}
                  onChange={e => setVoiceProfile(e.target.value)}
                  className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                >
                  {voiceProfiles.map(vp => <option key={vp}>{vp}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">EMOTIONAL TONE</label>
                <select
                  value={tone}
                  onChange={e => setTone(e.target.value)}
                  className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                >
                  {tones.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono text-slate-400 block mb-1">SPEED ({speed}x)</label>
                  <input
                    type="range"
                    min="0.5"
                    max="1.5"
                    step="0.1"
                    value={speed}
                    onChange={e => setSpeed(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-slate-400 block mb-1">PITCH ({pitch})</label>
                  <input
                    type="range"
                    min="0.5"
                    max="1.5"
                    step="0.1"
                    value={pitch}
                    onChange={e => setPitch(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={isPlayingVoice ? handleStopVoice : handlePlayVoice}
                  className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs flex items-center justify-center gap-2 border border-slate-700 transition"
                >
                  {isPlayingVoice ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                  <span>{isPlayingVoice ? 'Stop Audio' : 'Test Speech'}</span>
                </button>
                <button
                  onClick={handleGenerateVoice}
                  disabled={isLoading}
                  className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition"
                >
                  {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>Analyze Direction</span>
                </button>
              </div>
            </div>

            {/* Output Panel */}
            <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                      <Headphones className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-100">{voiceProfile}</h3>
                      <p className="text-[11px] text-cyan-400 font-mono">{tone} • {speed}x Rate</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      audioController.playSound('click');
                      alert('Downloading synthesized audio in high-fidelity MP3 format...');
                    }}
                    className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition"
                  >
                    <Download className="w-3.5 h-3.5" /> Download MP3
                  </button>
                </div>

                {/* Simulated Audio Waveform Visualizer */}
                <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800/80 flex flex-col items-center justify-center space-y-4">
                  <div className="flex items-center gap-1 h-12">
                    {[40, 70, 30, 90, 60, 100, 45, 80, 50, 95, 35, 75, 55, 85, 40, 65, 30, 90, 50, 70].map((h, i) => (
                      <div
                        key={i}
                        className="w-1.5 bg-gradient-to-t from-cyan-500 to-indigo-500 rounded-full transition-all duration-300"
                        style={{
                          height: isPlayingVoice ? `${Math.max(15, (h * Math.random() * 1.2))}%` : `${h * 0.4}%`,
                          opacity: isPlayingVoice ? 1 : 0.5
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    {isPlayingVoice ? 'Synthesizing voice wave in real-time...' : 'Ready for vocal playback'}
                  </span>
                </div>

                {voiceResult && (
                  <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase">Neural Vocal Guidance</span>
                    <p className="text-xs text-slate-300 leading-relaxed font-mono">
                      {voiceResult.phoneticGuidance || voiceResult.pacing || JSON.stringify(voiceResult)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Music Studio Tab */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6 bg-slate-900/60 border border-slate-800/80 p-5 rounded-3xl backdrop-blur">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">SONG CONCEPT & INSTRUMENTS</label>
                <textarea
                  value={musicPrompt}
                  onChange={e => setMusicPrompt(e.target.value)}
                  rows={4}
                  className="w-full p-3.5 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2.5">GENRE & STYLE</label>
                <div className="grid grid-cols-2 gap-2">
                  {genres.map(g => (
                    <button
                      key={g}
                      onClick={() => setGenre(g)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium transition text-left ${
                        genre === g
                          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                          : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handlePlayMusicPreview}
                  className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-indigo-300 font-bold text-xs flex items-center justify-center gap-2 border border-slate-700 transition"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Test {genre} Loop</span>
                </button>
                <button
                  onClick={handleGenerateMusic}
                  disabled={isLoading}
                  className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition"
                >
                  {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>Compose Score</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
              {musicResult ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div>
                      <span className="text-[10px] font-mono bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-full uppercase">
                        {musicResult.genre} • {musicResult.bpm} BPM • {musicResult.key}
                      </span>
                      <h3 className="text-lg font-bold text-slate-100 mt-2">{musicResult.title}</h3>
                    </div>
                    <button
                      onClick={() => {
                        audioController.playSound('click');
                        alert('Downloading master 24-bit WAV instrumental track...');
                      }}
                      className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs flex items-center gap-2 transition"
                    >
                      <Download className="w-3.5 h-3.5" /> Download WAV
                    </button>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                    <span className="text-xs font-mono uppercase text-indigo-400">Chord Progression & Arrangement</span>
                    <div className="flex flex-wrap gap-2">
                      {musicResult.chordProgression?.map((c: string, i: number) => (
                        <span key={i} className="px-4 py-2 rounded-xl bg-indigo-950/50 border border-indigo-500/30 text-indigo-300 font-mono text-sm font-bold">
                          {c}
                        </span>
                      ))}
                    </div>
                    {musicResult.arrangement && (
                      <div className="space-y-2 pt-2">
                        {musicResult.arrangement.map((arr: any, idx: number) => (
                          <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs flex justify-between">
                            <span className="font-bold text-slate-200">{arr.section} ({arr.bars} Bars)</span>
                            <span className="text-slate-400">{arr.description}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="h-full min-h-[380px] flex flex-col items-center justify-center text-center text-slate-500 space-y-3">
                  <Music className="w-12 h-12 text-slate-600 mx-auto" />
                  <h3 className="text-base font-semibold text-slate-300">AI Music Creator</h3>
                  <p className="text-xs max-w-sm">Select a genre on the left and click test loop to hear instant synth chords or compose a full song structure.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
