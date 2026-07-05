import React, { useState } from 'react';
import {
  Briefcase,
  GraduationCap,
  Sparkles,
  RefreshCw,
  RotateCcw,
  CheckCircle,
  HelpCircle,
  Award,
  BookOpen
} from 'lucide-react';
import { audioController } from '../utils/audio';

interface BusinessEduStudioProps {
  onGenerateBusiness: (prompt: string, type: string) => Promise<any>;
  onGenerateEducation: (topic: string) => Promise<any>;
  isLoading: boolean;
}

export const BusinessEduStudio: React.FC<BusinessEduStudioProps> = ({
  onGenerateBusiness,
  onGenerateEducation,
  isLoading
}) => {
  const [activeTab, setActiveTab] = useState<'biz' | 'edu'>('biz');

  // Business States
  const [bizPrompt, setBizPrompt] = useState('AI Super App company launching multi-domain studio targeting enterprise workflow automation.');
  const [bizType, setBizType] = useState('SWOT Analysis');
  const [bizResult, setBizResult] = useState<any | null>(null);

  // Education States
  const [eduTopic, setEduTopic] = useState('Quantum Computing Superposition & Entanglement');
  const [eduResult, setEduResult] = useState<any | null>(null);
  const [flippedIdx, setFlippedIdx] = useState<number | null>(null);

  // Quiz game state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showScore, setShowScore] = useState(false);

  const bizTypes = ['SWOT Analysis', 'Executive Business Plan', 'Marketing Strategy Plan', 'Financial Risk Forecast', 'Investor Pitch Deck'];

  const handleGenBiz = async () => {
    if (!bizPrompt.trim() || isLoading) return;
    audioController.playSound('generate');
    const data = await onGenerateBusiness(bizPrompt, bizType);
    if (data) {
      setBizResult(data);
      audioController.playSound('success');
    }
  };

  const handleGenEdu = async () => {
    if (!eduTopic.trim() || isLoading) return;
    audioController.playSound('generate');
    const data = await onGenerateEducation(eduTopic);
    if (data) {
      setEduResult(data);
      setSelectedAnswers({});
      setShowScore(false);
      audioController.playSound('success');
    }
  };

  const calculateScore = () => {
    if (!eduResult?.quiz) return 0;
    let correct = 0;
    eduResult.quiz.forEach((q: any, i: number) => {
      if (selectedAnswers[i] === q.correctAnswer) correct++;
    });
    return correct;
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-950 p-6 text-slate-100">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2.5">
              {activeTab === 'biz' ? <Briefcase className="w-7 h-7 text-amber-400" /> : <GraduationCap className="w-7 h-7 text-cyan-400" />}
              <span>{activeTab === 'biz' ? 'AI Business Advisor & Analyst' : 'AI Education & Study Hub'}</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              {activeTab === 'biz'
                ? 'Generate SWOT analysis, executive business plans, and financial strategies.'
                : 'Interactive study flashcards, customized explanations, and automated quiz games.'}
            </p>
          </div>
          <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-2xl self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('biz')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                activeTab === 'biz' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" /> Business Advisor
            </button>
            <button
              onClick={() => setActiveTab('edu')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                activeTab === 'edu' ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" /> Education Hub
            </button>
          </div>
        </div>

        {activeTab === 'biz' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6 bg-slate-900/60 border border-slate-800/80 p-5 rounded-3xl backdrop-blur">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">REPORT TYPE</label>
                <div className="space-y-1.5">
                  {bizTypes.map(t => (
                    <button
                      key={t}
                      onClick={() => setBizType(t)}
                      className={`w-full p-2.5 rounded-xl text-xs font-medium transition text-left ${
                        bizType === t ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm' : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">COMPANY OR PROJECT DETAILS</label>
                <textarea
                  value={bizPrompt}
                  onChange={e => setBizPrompt(e.target.value)}
                  rows={4}
                  className="w-full p-3.5 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition resize-none"
                />
              </div>

              <button
                onClick={handleGenBiz}
                disabled={isLoading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 text-slate-950 font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition"
              >
                {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>Analyze Strategy</span>
              </button>
            </div>

            <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 rounded-3xl p-6">
              {bizResult ? (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-amber-300">{bizResult.title || bizType}</h3>
                  <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 whitespace-pre-wrap text-sm text-slate-200 leading-relaxed max-h-[500px] overflow-y-auto font-sans">
                    {bizResult.text || bizResult.contentMarkdown || JSON.stringify(bizResult, null, 2)}
                  </div>
                </div>
              ) : (
                <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center text-slate-500 space-y-3">
                  <Briefcase className="w-12 h-12 text-slate-600 mx-auto" />
                  <h3 className="text-base font-semibold text-slate-300">Business Strategy Studio</h3>
                  <p className="text-xs max-w-sm">Select a report type to generate executive plans and competitive SWOT matrices.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Education Hub Tab */
          <div className="space-y-8">
            <div className="max-w-3xl mx-auto flex gap-3">
              <input
                type="text"
                value={eduTopic}
                onChange={e => setEduTopic(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleGenEdu()}
                placeholder="Enter study topic (e.g. Calculus, Cell Biology, Python OOP)..."
                className="flex-1 p-4 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-slate-100 focus:outline-none focus:border-cyan-500 transition shadow-inner"
              />
              <button
                onClick={handleGenEdu}
                disabled={!eduTopic.trim() || isLoading}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 text-white font-bold text-sm shadow-lg flex items-center gap-2 transition"
              >
                {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <GraduationCap className="w-4 h-4" />}
                <span>Generate Study Hub</span>
              </button>
            </div>

            {eduResult && (
              <div className="space-y-10">
                {/* Topic Overview */}
                <div className="p-6 rounded-3xl bg-slate-900/80 border border-cyan-500/30 space-y-3">
                  <h3 className="text-lg font-bold text-cyan-300">{eduResult.topic || eduTopic}</h3>
                  <p className="text-sm text-slate-200 leading-relaxed">{eduResult.explanation}</p>
                </div>

                {/* Interactive Flashcards */}
                {eduResult.flashcards && (
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono uppercase text-slate-400 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-cyan-400" /> Interactive Flashcards (Click Card to Flip)
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {eduResult.flashcards.map((fc: any, i: number) => (
                        <div
                          key={i}
                          onClick={() => {
                            audioController.playSound('click');
                            setFlippedIdx(flippedIdx === i ? null : i);
                          }}
                          className="h-44 p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 hover:border-cyan-500/50 cursor-pointer flex flex-col justify-center items-center text-center transition duration-300 shadow-md select-none group"
                        >
                          <span className="text-[10px] font-mono uppercase text-slate-500 mb-2 block">
                            Card {i + 1} • {flippedIdx === i ? 'Answer' : 'Question'}
                          </span>
                          <p className={`text-xs sm:text-sm font-semibold transition ${flippedIdx === i ? 'text-cyan-300' : 'text-slate-100'}`}>
                            {flippedIdx === i ? fc.back : fc.front}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Interactive Quiz Engine */}
                {eduResult.quiz && (
                  <div className="space-y-6 pt-6 border-t border-slate-800">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-mono uppercase text-slate-400 flex items-center gap-2">
                        <Award className="w-4 h-4 text-amber-400" /> Interactive Quiz Assessment
                      </h4>
                      {showScore && (
                        <div className="px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold">
                          Score: {calculateScore()} / {eduResult.quiz.length} Correct
                        </div>
                      )}
                    </div>

                    <div className="space-y-6">
                      {eduResult.quiz.map((q: any, qIdx: number) => (
                        <div key={qIdx} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
                          <p className="text-sm font-bold text-slate-100">{qIdx + 1}. {q.question}</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {q.options.map((opt: string, optIdx: number) => {
                              const isSelected = selectedAnswers[qIdx] === optIdx;
                              const isCorrect = showScore && optIdx === q.correctAnswer;
                              const isWrong = showScore && isSelected && optIdx !== q.correctAnswer;
                              return (
                                <button
                                  key={optIdx}
                                  onClick={() => {
                                    if (showScore) return;
                                    audioController.playSound('click');
                                    setSelectedAnswers({ ...selectedAnswers, [qIdx]: optIdx });
                                  }}
                                  className={`p-3.5 rounded-xl text-left text-xs font-medium transition flex items-center justify-between ${
                                    isCorrect ? 'bg-emerald-500/20 border border-emerald-500 text-emerald-300 font-bold' :
                                    isWrong ? 'bg-rose-500/20 border border-rose-500 text-rose-300' :
                                    isSelected ? 'bg-cyan-500/20 border border-cyan-500 text-cyan-300' : 'bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300'
                                  }`}
                                >
                                  <span>{opt}</span>
                                  {isCorrect && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                          {showScore && q.explanation && (
                            <p className="text-xs text-slate-400 bg-slate-950 p-3 rounded-xl border border-slate-800">
                              <strong className="text-cyan-400">Explanation: </strong> {q.explanation}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>

                    {!showScore && (
                      <button
                        onClick={() => {
                          audioController.playSound('success');
                          setShowScore(true);
                        }}
                        disabled={Object.keys(selectedAnswers).length < eduResult.quiz.length}
                        className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 disabled:opacity-40 text-slate-950 font-bold text-sm shadow-lg transition"
                      >
                        Submit Quiz & View Score
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
