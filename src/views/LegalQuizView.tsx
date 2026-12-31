import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Scale,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { LEGAL_SCENARIOS, LegalScenario } from '../data/legalScenarios';
import { recordQuizAttempt } from '../utils/caseviaDb';

interface AnswerRecord {
  scenarioId: string;
  optionId: string;
  isCorrect: boolean;
  xpEarned: number;
}

export const LegalQuizView: React.FC = () => {
  const [questions] = useState<LegalScenario[]>(LEGAL_SCENARIOS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [finished, setFinished] = useState(false);

  const current = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;
  const chosenOption = current.options.find((o) => o.id === selectedOption);
  const progressPct = Math.round(
    ((currentIndex + (selectedOption ? 1 : 0)) / questions.length) * 100
  );

  const totalCorrect = answers.filter((a) => a.isCorrect).length;
  const totalXp = answers.reduce((sum, a) => sum + a.xpEarned, 0);
  const accuracy =
    questions.length > 0 ? Math.round((totalCorrect / questions.length) * 100) : 0;

  const handleSelect = (optionId: string) => {
    if (selectedOption) return; // lock choice after answering
    const opt = current.options.find((o) => o.id === optionId);
    if (!opt) return;
    setSelectedOption(optionId);
    setAnswers((prev) => [
      ...prev,
      {
        scenarioId: current.id,
        optionId: opt.id,
        isCorrect: opt.isCorrect,
        xpEarned: opt.isCorrect ? current.xp : 0,
      },
    ]);
  };

  const handleNext = () => {
    if (isLast) {
      const finalCorrect = answers.filter((a) => a.isCorrect).length;
      const finalXp = answers.reduce((sum, a) => sum + a.xpEarned, 0);
      const finalAcc =
        questions.length > 0 ? Math.round((finalCorrect / questions.length) * 100) : 0;
      recordQuizAttempt({
        score: finalCorrect,
        total: questions.length,
        accuracy: finalAcc,
        xpEarned: finalXp,
      });
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinished(false);
  };

  if (finished) {
    const verdict =
      accuracy >= 85
        ? 'Outstanding Legal Judgement'
        : accuracy >= 60
        ? 'Strong Practical Awareness'
        : 'Keep Building Your Confidence';

    return (
      <div className="mx-auto max-w-3xl space-y-6 pb-10">
        <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/30 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-8 text-center text-white shadow-soft">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d4a853]/40 bg-[#d4a853]/15 text-[#f5dda0]">
            <Award className="h-8 w-8" />
          </div>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#f5dda0]">
            Quiz Complete
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold text-white">
            {verdict}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
            You answered {totalCorrect} of {questions.length} multiple-choice legal
            decisions correctly.
          </p>

          <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3">
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-3">
              <p className="text-xl font-bold text-white">{accuracy}%</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Accuracy
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-3">
              <p className="text-xl font-bold text-emerald-300">
                {totalCorrect}/{questions.length}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Correct
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-3">
              <p className="text-xl font-bold text-[#f5dda0]">{totalXp}</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                XP Earned
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRestart}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c8963e] via-[#d4a853] to-[#e8c675] px-6 py-2.5 text-sm font-semibold text-[#070b14] shadow-[0_8px_24px_rgba(212,168,83,0.28)] transition hover:brightness-105"
          >
            <RotateCcw className="h-4 w-4" />
            Retake Quiz
          </button>
        </section>

        {/* Review Summary */}
        <section className="safora-card p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Decision Review
          </h2>
          <div className="mt-4 space-y-3">
            {questions.map((q, idx) => {
              const rec = answers.find((a) => a.scenarioId === q.id);
              const ok = rec?.isCorrect ?? false;
              return (
                <div
                  key={q.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Q{idx + 1} · {q.category}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {q.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {q.applicableLaw}
                    </p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      ok
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                        : 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                    }`}
                  >
                    {ok ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" />
                        Review
                      </>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-10">
      {/* Header */}
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
              <ClipboardCheck className="h-3.5 w-3.5 text-[#d4a853]" />
              <span>Interactive Decision Challenge</span>
            </div>
            <h1 className="font-display mt-2.5 text-2xl font-semibold text-white">
              Multiple-Choice Legal Scenarios
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-slate-700/70 bg-slate-900/60 px-3.5 py-2 text-center">
              <p className="text-sm font-bold text-white">
                {currentIndex + 1} / {questions.length}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Question
              </p>
            </div>
            <div className="rounded-xl border border-slate-700/70 bg-slate-900/60 px-3.5 py-2 text-center">
              <p className="flex items-center justify-center gap-1 text-sm font-bold text-[#f5dda0]">
                <Trophy className="h-3.5 w-3.5 text-[#d4a853]" />
                {totalXp}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                XP
              </p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="mb-1 flex items-center justify-between text-[11px] text-slate-300">
            <span>Progress</span>
            <span className="font-semibold text-[#f5dda0]">{progressPct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#b8862d] via-[#d4a853] to-[#f5dda0] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Active Question Card */}
      <section className="safora-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-1 text-[11px] font-bold text-[#9a7024] dark:text-[#f5dda0]">
            {current.category}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {current.difficulty}
          </span>
          <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[11px] font-bold text-amber-700 dark:text-amber-300">
            +{current.xp} XP
          </span>
        </div>

        <h2 className="font-display mt-4 text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl">
          {current.title}
        </h2>

        <p className="mt-3 rounded-2xl border border-slate-200/80 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200">
          {current.situation}
        </p>

        <div className="mt-6 space-y-3">
          {current.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            const revealCorrect = Boolean(selectedOption) && opt.isCorrect;
            let cardClass =
              'border-slate-200 bg-white hover:border-[#d4a853]/60 dark:border-slate-700 dark:bg-slate-900/60';
            if (revealCorrect) {
              cardClass =
                'border-emerald-500 bg-emerald-50/70 dark:border-emerald-500/60 dark:bg-emerald-500/10';
            } else if (isSelected && !opt.isCorrect) {
              cardClass =
                'border-rose-500 bg-rose-50/70 dark:border-rose-500/60 dark:bg-rose-500/10';
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(selectedOption)}
                onClick={() => handleSelect(opt.id)}
                className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left text-sm transition disabled:cursor-default ${cardClass}`}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-300 text-xs font-bold uppercase text-slate-600 dark:border-slate-600 dark:text-slate-300">
                  {opt.id}
                </span>
                <span className="flex-1 text-slate-800 dark:text-slate-100">
                  {opt.label}
                </span>
                {revealCorrect && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                )}
                {isSelected && !opt.isCorrect && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Explanation */}
        {chosenOption && (
          <div className="mt-6 space-y-4">
            <div
              className={`rounded-2xl border p-4 ${
                chosenOption.isCorrect
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200'
                  : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="h-4 w-4" />
                {chosenOption.isCorrect ? 'Correct Legal Decision' : 'Better Decision Available'}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed">
                {chosenOption.feedback}
              </p>
            </div>

            <div className="rounded-2xl border border-[#d4a853]/25 bg-[#d4a853]/10 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                <Scale className="h-3.5 w-3.5" />
                Governing Law
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                {current.applicableLaw}
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c8963e] via-[#d4a853] to-[#e8c675] px-6 py-2.5 text-sm font-semibold text-[#070b14] shadow-[0_8px_24px_rgba(212,168,83,0.28)] transition hover:brightness-105"
              >
                {isLast ? 'View Results' : 'Next Scenario'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
