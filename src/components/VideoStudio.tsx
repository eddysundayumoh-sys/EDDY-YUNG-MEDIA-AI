import React, { useState } from 'react';
import {
  Video,
  Play,
  Film,
  Sparkles,
  Download,
  Scissors,
  Wand2,
  Volume2,
  FileText,
  Clock,
  Check,
  RefreshCw,
  Sliders,
  Maximize
} from 'lucide-react';
import { audioController } from '../utils/audio';

interface VideoStudioProps {
  onGenerateVideo: (prompt: string, format: string, duration: string) => Promise<any>;
  isLoading: boolean;
}

export const VideoStudio: React.FC<VideoStudioProps> = ({ onGenerateVideo, isLoading }) => {
  const [activeTab, setActiveTab] = useState<'generate' | 'edit'>('generate');
  const [prompt, setPrompt] = useState('');
  const [format, setFormat] = useState('YouTube Shorts');
  const [duration, setDuration] = useState('60 sec');
  const [result, setResult] = useState<any | null>(null);

  // Editor simulation states
  const [editFile, setEditFile] = useState<string | null>(null);
  const [editFeatures, setEditFeatures] = useState({
    removeBg: true,
    autoSubtitles: true,
    translateSubtitles: false,
    removeNoise: true,
    autoZoom: true,
    colorGrading: 'Cinematic Teal/Orange',
    exportResolution: '4K Ultra HD'
  });
  const [isProcessingEdit, setIsProcessingEdit] = useState(false);
  const [editComplete, setEditComplete] = useState(false);

  const formats = [
    'YouTube Shorts',
    'TikTok',
    'Instagram Reels',
    'Commercial Ad',
    'Product Video',
    'Movie Trailer',
    'Documentary',
    'Explainer Video'
  ];

  const durations = ['15 sec', '30 sec', '60 sec', '90 sec', '3 min', '5 min'];

  const handleGenerate = async () => {
    if (!prompt.trim() || isLoading) return;
    audioController.playSound('generate');
    const data = await onGenerateVideo(prompt, format, duration);
    if (data) {
      setResult(data);
      audioController.playSound('success');
    }
  };

  const handleRunVideoEditor = () => {
    if (!editFile) return;
    setIsProcessingEdit(true);
    audioController.playSound('generate');
    setTimeout(() => {
      setIsProcessingEdit(false);
      setEditComplete(true);
      audioController.playSound('success');
    }, 2500);
  };

  const downloadSrt = () => {
    if (!result?.srtSubtitles) return;
    audioController.playSound('click');
    const blob = new Blob([result.srtSubtitles], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EDDY_YUNG_AI_${format.replace(/\s+/g, '_')}_Subtitles.srt`;
    a.click();
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-950 p-6 text-slate-100">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header with tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2.5">
              <Video className="w-7 h-7 text-cyan-400" />
              <span>AI Video & Studio Editor</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Generate full production video blueprints or edit existing clips with neural motion tracking and auto-subtitles.
            </p>
          </div>
          <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-2xl self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('generate')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                activeTab === 'generate'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Film className="w-3.5 h-3.5" /> AI Video Generator
            </button>
            <button
              onClick={() => setActiveTab('edit')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                activeTab === 'edit'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" /> AI Video Editor
            </button>
          </div>
        </div>

        {activeTab === 'generate' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Controls */}
            <div className="lg:col-span-1 space-y-6 bg-slate-900/60 border border-slate-800/80 p-5 rounded-3xl backdrop-blur">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">VIDEO CONCEPT & SCRIPT PROMPT</label>
                <textarea
                  value={prompt}
                  onChange={e => setPrompt(e.target.value)}
                  placeholder="e.g. Dynamic launch ad for EDDY YUNG AI showcasing coding, image synthesis, and AI search with high energy..."
                  rows={4}
                  className="w-full p-3.5 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2.5">VIDEO FORMAT & PLATFORM</label>
                <div className="grid grid-cols-2 gap-2">
                  {formats.map(f => (
                    <button
                      key={f}
                      onClick={() => setFormat(f)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium transition text-left ${
                        format === f
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                          : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">DURATION</label>
                <div className="grid grid-cols-3 gap-2">
                  {durations.map(d => (
                    <button
                      key={d}
                      onClick={() => setDuration(d)}
                      className={`py-2 rounded-xl text-xs font-mono transition text-center ${
                        duration === d
                          ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                          : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isLoading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-40 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Synthesizing Storyboard...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate Video Blueprint</span>
                  </>
                )}
              </button>
            </div>

            {/* Results Timeline & Production Package */}
            <div className="lg:col-span-2 space-y-6">
              {isLoading ? (
                <div className="h-full min-h-[420px] bg-slate-900/80 border border-slate-800 rounded-3xl flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full border-4 border-cyan-500/20 border-t-cyan-500 animate-spin flex items-center justify-center">
                    <Video className="w-6 h-6 text-cyan-400" />
                  </div>
                  <p className="text-sm font-semibold text-slate-300">Rendering storyboard & timing scenes...</p>
                  <p className="text-xs text-slate-500 max-w-sm">Synthesizing narration scripts, camera moves, and SRT subtitle timecodes for {duration}.</p>
                </div>
              ) : result ? (
                <div className="space-y-6">
                  {/* Hero Summary */}
                  <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono bg-cyan-500/20 text-cyan-300 px-2.5 py-1 rounded-full uppercase">
                        {result.format} • {result.duration}
                      </span>
                      <h3 className="text-lg font-bold text-slate-100 mt-2">{result.title}</h3>
                      <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                        <Volume2 className="w-3.5 h-3.5 text-cyan-400" /> Audio Score: {result.backgroundMusicStyle}
                      </p>
                    </div>
                    {result.srtSubtitles && (
                      <button
                        onClick={downloadSrt}
                        className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs flex items-center gap-2 transition shrink-0"
                      >
                        <Download className="w-4 h-4" /> Download Subtitle (.SRT)
                      </button>
                    )}
                  </div>

                  {/* Scene-by-Scene Timeline */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono uppercase text-slate-400 px-1">Production Scene Timeline</h4>
                    {result.scenes?.map((scene: any, idx: number) => (
                      <div key={idx} className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800/80 hover:border-slate-700 transition space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                          <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" /> Scene {idx + 1} ({scene.timecode})
                          </span>
                          <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                            {scene.camera}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          <div>
                            <span className="text-[10px] font-mono uppercase text-slate-500 block mb-1">Visual Direction</span>
                            <p className="text-slate-200 leading-relaxed">{scene.visual}</p>
                          </div>
                          <div>
                            <span className="text-[10px] font-mono uppercase text-cyan-400 block mb-1">Narrator Voiceover</span>
                            <p className="text-cyan-200/90 font-medium italic leading-relaxed bg-cyan-950/30 p-2.5 rounded-xl border border-cyan-500/20">
                              "{scene.voiceover}"
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="h-full min-h-[420px] bg-slate-900/60 border border-slate-800 rounded-3xl flex flex-col items-center justify-center p-8 text-center text-slate-500 space-y-3">
                  <Film className="w-12 h-12 text-slate-600 mx-auto" />
                  <h3 className="text-base font-semibold text-slate-300">Video Studio Ready</h3>
                  <p className="text-xs max-w-sm">Enter your topic on the left to generate complete scenes, camera angles, voiceover lines, and subtitle tracks.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Video Editor Tab */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6 bg-slate-900/60 border border-slate-800/80 p-5 rounded-3xl backdrop-blur">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">SOURCE VIDEO CLIP</label>
                <div
                  onClick={() => setEditFile('EDDY_YUNG_AI_RAW_PROMO_4K.mp4')}
                  className="border-2 border-dashed border-slate-700 hover:border-cyan-500 rounded-2xl p-6 text-center cursor-pointer transition bg-slate-950/60"
                >
                  <Film className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                  <p className="text-xs font-semibold text-slate-300">
                    {editFile ? editFile : 'Click to Upload Video (MP4, MOV, MKV)'}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1">Supports up to 4K 60fps rendering</p>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-300 block">NEURAL EDITOR TOOLS</label>
                <div className="space-y-2">
                  <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span>🎬 Auto Subtitles & Transcribe</span>
                    <input type="checkbox" checked={editFeatures.autoSubtitles} onChange={e => setEditFeatures({ ...editFeatures, autoSubtitles: e.target.checked })} className="accent-cyan-500 rounded" />
                  </label>
                  <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span>✨ Green Screen / Remove Background</span>
                    <input type="checkbox" checked={editFeatures.removeBg} onChange={e => setEditFeatures({ ...editFeatures, removeBg: e.target.checked })} className="accent-cyan-500 rounded" />
                  </label>
                  <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span>🔇 Audio Noise Cleanup & Dolby Boost</span>
                    <input type="checkbox" checked={editFeatures.removeNoise} onChange={e => setEditFeatures({ ...editFeatures, removeNoise: e.target.checked })} className="accent-cyan-500 rounded" />
                  </label>
                  <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span>🔍 Dynamic Auto-Zoom on Speaker</span>
                    <input type="checkbox" checked={editFeatures.autoZoom} onChange={e => setEditFeatures({ ...editFeatures, autoZoom: e.target.checked })} className="accent-cyan-500 rounded" />
                  </label>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">COLOR GRADING LUT</label>
                <select
                  value={editFeatures.colorGrading}
                  onChange={e => setEditFeatures({ ...editFeatures, colorGrading: e.target.value })}
                  className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                >
                  <option>Cinematic Teal/Orange</option>
                  <option>Cyberpunk Neon High Contrast</option>
                  <option>Vintage Documentary 16mm</option>
                  <option>Pure Rec.709 Natural</option>
                </select>
              </div>

              <button
                onClick={handleRunVideoEditor}
                disabled={!editFile || isProcessingEdit}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-40 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition"
              >
                {isProcessingEdit ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Processing Neural Video...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    <span>Apply AI Transformations</span>
                  </>
                )}
              </button>
            </div>

            {/* Editor Canvas Output */}
            <div className="lg:col-span-2 flex flex-col justify-center items-center bg-slate-900/80 border border-slate-800 rounded-3xl min-h-[420px] p-6 text-center">
              {isProcessingEdit ? (
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-full border-4 border-cyan-500/20 border-t-cyan-500 animate-spin mx-auto" />
                  <h4 className="text-base font-bold text-slate-200">Processing Video Tracks</h4>
                  <p className="text-xs text-slate-400 max-w-md">Isolating audio frequencies, applying 4K neural enhancement, and syncing animated captions...</p>
                </div>
              ) : editComplete ? (
                <div className="space-y-5 max-w-lg">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-xl">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-100">Video Render Complete!</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Applied <strong className="text-cyan-400">{editFeatures.colorGrading}</strong>, background cleanup, and animated subtitles to <strong className="text-white">{editFile}</strong>.
                  </p>
                  <button
                    onClick={() => {
                      audioController.playSound('click');
                      alert('Downloading processed 4K video container...');
                    }}
                    className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-sm shadow-lg flex items-center justify-center gap-2 mx-auto transition"
                  >
                    <Download className="w-4 h-4" /> Download Processed 4K Video
                  </button>
                </div>
              ) : (
                <div className="space-y-3 text-slate-500">
                  <Scissors className="w-12 h-12 text-slate-600 mx-auto" />
                  <h3 className="text-base font-semibold text-slate-300">AI Video Editor</h3>
                  <p className="text-xs max-w-sm">Upload a video clip or click sample to test studio transformations.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
