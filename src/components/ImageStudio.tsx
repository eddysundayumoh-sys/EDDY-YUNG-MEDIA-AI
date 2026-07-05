import React, { useState } from 'react';
import {
  Image as ImageIcon,
  Sparkles,
  Download,
  Maximize2,
  Wand2,
  Layers,
  Sliders,
  RefreshCw,
  Eye,
  Check
} from 'lucide-react';
import { audioController } from '../utils/audio';

interface ImageStudioProps {
  onGenerateImage: (prompt: string, style: string, aspectRatio: string) => Promise<any>;
  isLoading: boolean;
}

export const ImageStudio: React.FC<ImageStudioProps> = ({ onGenerateImage, isLoading }) => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Cinematic');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [hdOutput, setHdOutput] = useState(true);
  const [removeBg, setRemoveBg] = useState(false);
  const [upscale, setUpscale] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [downloaded, setDownloaded] = useState(false);

  const styles = [
    'Cinematic',
    'Realistic',
    'Anime',
    '3D Render',
    'Product Photography',
    'Logo Design',
    'Flyer & Poster',
    'Fantasy Art',
    'Cyberpunk Neon',
    'Minimalist Graphic'
  ];

  const aspectRatios = ['1:1', '16:9', '9:16', '4:3', '3:2'];

  const handleGenerate = async () => {
    if (!prompt.trim() || isLoading) return;
    audioController.playSound('generate');
    const data = await onGenerateImage(prompt, style, aspectRatio);
    if (data) {
      setResult(data);
      audioController.playSound('success');
    }
  };

  const handleDownload = () => {
    if (!result?.svgPreview && !result?.enhancedPrompt) return;
    audioController.playSound('click');
    const blob = new Blob([result.svgPreview || result.enhancedPrompt], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EDDY_YUNG_AI_IMAGE_${Date.now()}.svg`;
    a.click();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#050608] p-8 text-slate-200">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-light tracking-tight text-white flex items-center gap-2.5">
            <ImageIcon className="w-7 h-7 text-indigo-400" />
            <span className="font-semibold">AI Image Studio</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Generate cinematic art, realistic product photos, logos, and marketing flyers with ultra-high resolution specs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Controls Column */}
          <div className="lg:col-span-1 space-y-6 bg-[#0A0B10] border border-white/10 p-6 rounded-2xl shadow-xl">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">PROMPT DESCRIPTION</label>
              <textarea
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="e.g. Futuristic glassmorphic smartwatch floating over neon Tokyo cityscape at sunset, 8k professional studio lighting..."
                rows={4}
                className="w-full p-3.5 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition resize-none"
              />
            </div>

            {/* Style Selector */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2.5">ART STYLE</label>
              <div className="flex flex-wrap gap-1.5">
                {styles.map(s => (
                  <button
                    key={s}
                    onClick={() => setStyle(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      style === s
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">ASPECT RATIO</label>
              <div className="grid grid-cols-5 gap-2">
                {aspectRatios.map(ar => (
                  <button
                    key={ar}
                    onClick={() => setAspectRatio(ar)}
                    className={`py-2 rounded-lg text-xs font-mono transition text-center ${
                      aspectRatio === ar
                        ? 'bg-indigo-600 text-white font-bold shadow-md'
                        : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {ar}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Production Enhancements */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">STUDIO ENHANCEMENTS</label>
              <div className="space-y-2">
                <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" /> HD 4K Quality Rendering
                  </span>
                  <input
                    type="checkbox"
                    checked={hdOutput}
                    onChange={e => setHdOutput(e.target.checked)}
                    className="accent-indigo-500 rounded"
                  />
                </label>
                <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="flex items-center gap-2">
                    <Wand2 className="w-4 h-4 text-indigo-400" /> AI Background Removal
                  </span>
                  <input
                    type="checkbox"
                    checked={removeBg}
                    onChange={e => setRemoveBg(e.target.checked)}
                    className="accent-indigo-500 rounded"
                  />
                </label>
                <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="flex items-center gap-2">
                    <Maximize2 className="w-4 h-4 text-indigo-400" /> 4X Neural Upscaling
                  </span>
                  <input
                    type="checkbox"
                    checked={upscale}
                    onChange={e => setUpscale(e.target.checked)}
                    className="accent-indigo-500 rounded"
                  />
                </label>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isLoading}
              className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-medium text-sm shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Canvas...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Image Asset</span>
                </>
              )}
            </button>
          </div>

          {/* Preview Canvas */}
          <div className="lg:col-span-2 flex flex-col">
            <div className="flex-1 min-h-[420px] bg-[#0A0B10] border border-white/10 rounded-2xl flex flex-col overflow-hidden relative shadow-2xl">
              {isLoading ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-indigo-400" />
                  </div>
                  <p className="text-sm font-semibold text-slate-300">Rendering visual neural layers...</p>
                  <p className="text-xs text-slate-500 max-w-sm">Applying {style} lighting, volumetric shadows, and {aspectRatio} framing.</p>
                </div>
              ) : result ? (
                <div className="flex-1 flex flex-col p-6">
                  {/* Visual Preview SVG or Image */}
                  <div className="flex-1 bg-[#050608] rounded-xl overflow-hidden border border-white/10 flex items-center justify-center p-4 relative group">
                    {result.svgPreview ? (
                      <div
                        className="w-full h-full flex items-center justify-center"
                        dangerouslySetInnerHTML={{ __html: result.svgPreview }}
                      />
                    ) : (
                      <div className="text-center p-8">
                        <ImageIcon className="w-16 h-16 text-cyan-400 mx-auto mb-3 opacity-60" />
                        <h4 className="text-sm font-bold text-slate-200">{result.styleDetails || style} Generation</h4>
                        <p className="text-xs text-slate-400 max-w-md mt-1">{result.enhancedPrompt}</p>
                      </div>
                    )}
                  </div>

                  {/* Specification Breakdown Card */}
                  <div className="mt-4 p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono uppercase text-cyan-400">AI Neural Production Specs</span>
                      <div className="flex items-center gap-2">
                        {result.colorPalette && (
                          <div className="flex items-center gap-1">
                            {result.colorPalette.map((c: string, idx: number) => (
                              <div key={idx} className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: c }} title={c} />
                            ))}
                          </div>
                        )}
                        <button
                          onClick={handleDownload}
                          className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5 transition"
                        >
                          {downloaded ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                          <span>{downloaded ? 'Saved SVG' : 'Download Asset'}</span>
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 font-mono leading-relaxed bg-slate-900 p-3 rounded-xl border border-slate-800">
                      {result.enhancedPrompt}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3 text-slate-500">
                  <div className="w-16 h-16 rounded-2xl bg-slate-800/50 flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-slate-600" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-300">Canvas Ready for Production</h3>
                  <p className="text-xs max-w-sm leading-relaxed">
                    Enter a prompt on the left and choose an art style to generate cinematic visuals, product mockups, or logo graphics.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
