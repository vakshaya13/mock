import React, { useEffect, useState } from 'react';
import { Headphones, Pause, Play, Square, Volume2 } from 'lucide-react';
import { INDIAN_LAWS } from '../data/indianLaws';

export const VoiceLearningView: React.FC = () => {
  const [selectedId, setSelectedId] = useState(INDIAN_LAWS[0].id);
  const [rate, setRate] = useState(1);
  const [speaking, setSpeaking] = useState(false);

  const activeLaw = INDIAN_LAWS.find((l) => l.id === selectedId) ?? INDIAN_LAWS[0];
  const scriptText = `${activeLaw.title}. ${activeLaw.summary} Why it matters: ${activeLaw.whyItMatters} Everyday example: ${activeLaw.everydayExample}`;

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  const handlePlay = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    stopSpeech();
    const utterance = new SpeechSynthesisUtterance(scriptText);
    utterance.rate = rate;
    utterance.lang = 'en-IN';
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handlePauseToggle = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    } else {
      window.speechSynthesis.pause();
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
          <Headphones className="h-3.5 w-3.5 text-[#d4a853]" />
          <span>Voice Learning</span>
        </div>
        <h1 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
          Listen to Legal Explanations Aloud
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Pick any Indian law guide below and use your browser’s built-in voice reader to learn hands-free.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <aside className="space-y-2 lg:col-span-5">
          {INDIAN_LAWS.slice(0, 6).map((law) => (
            <button
              key={law.id}
              type="button"
              onClick={() => {
                stopSpeech();
                setSelectedId(law.id);
              }}
              className={`w-full rounded-2xl border p-3.5 text-left transition ${
                law.id === activeLaw.id
                  ? 'border-[#d4a853] bg-[#d4a853]/10'
                  : 'border-slate-200 bg-white hover:border-[#d4a853]/40 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                {law.shortCode}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                {law.title}
              </p>
            </button>
          ))}
        </aside>

        <section className="safora-card flex flex-col justify-between p-6 lg:col-span-7">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
              <Volume2 className="h-4 w-4" />
              Now Reading · {activeLaw.shortCode}
            </div>
            <h2 className="font-display mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
              {activeLaw.title}
            </h2>
            <p className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200">
              {scriptText}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlay}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c8963e] via-[#d4a853] to-[#e8c675] px-5 py-2.5 text-sm font-semibold text-[#070b14]"
              >
                <Play className="h-4 w-4" />
                {speaking ? 'Restart' : 'Play Aloud'}
              </button>
              <button
                type="button"
                onClick={handlePauseToggle}
                disabled={!speaking}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
              >
                <Pause className="h-4 w-4" />
                Pause
              </button>
              <button
                type="button"
                onClick={stopSpeech}
                disabled={!speaking}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
              >
                <Square className="h-4 w-4" />
                Stop
              </button>
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              Speed
              <select
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-900"
              >
                <option value={0.8}>0.8×</option>
                <option value={1}>1.0×</option>
                <option value={1.2}>1.2×</option>
              </select>
            </label>
          </div>
        </section>
      </div>
    </div>
  );
};
