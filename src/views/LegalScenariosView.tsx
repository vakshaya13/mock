import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  RotateCcw,
  Scale,
  ShieldAlert,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  LEGAL_SCENARIOS,
  LegalScenario,
  SCENARIO_CATEGORIES,
  ScenarioCategory,
} from '../data/legalScenarios';

const SOLVED_KEY = 'casevia-solved-scenarios';

function loadSolved(): string[] {
  try {
    const raw = localStorage.getItem(SOLVED_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export const LegalScenariosView: React.FC = () => {
  const [category, setCategory] = useState<ScenarioCategory | 'All'>('All');
  const [activeId, setActiveId] = useState<string>(LEGAL_SCENARIOS[0].id);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>(loadSolved);

  const filtered = useMemo(() => {
    if (category === 'All') return LEGAL_SCENARIOS;
    return LEGAL_SCENARIOS.filter((s) => s.category === category);
  }, [category]);

  const activeScenario: LegalScenario =
    filtered.find((s) => s.id === activeId) ?? filtered[0] ?? LEGAL_SCENARIOS[0];

  const chosen = activeScenario.options.find((o) => o.id === selectedOption);
  const earnedXp = LEGAL_SCENARIOS.filter((s) => solvedIds.includes(s.id)).reduce(
    (sum, s) => sum + s.xp,
    0
  );

  const handleSelectScenario = (id: string) => {
    setActiveId(id);
    setSelectedOption(null);
  };

  const handleChooseOption = (optionId: string, isCorrect: boolean) => {
    setSelectedOption(optionId);
    if (isCorrect && !solvedIds.includes(activeScenario.id)) {
      const next = [...solvedIds, activeScenario.id];
      setSolvedIds(next);
      try {
        localStorage.setItem(SOLVED_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
    }
  };

  const handleCategoryChange = (next: ScenarioCategory | 'All') => {
    setCategory(next);
    setSelectedOption(null);
    const list =
      next === 'All'
        ? LEGAL_SCENARIOS
        : LEGAL_SCENARIOS.filter((s) => s.category === next);
    if (list.length > 0 && !list.some((s) => s.id === activeId)) {
      setActiveId(list[0].id);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(212,168,83,0.4) 0%, rgba(7,11,20,0) 70%)',
          }}
        />
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
              <Compass className="h-3.5 w-3.5 text-[#d4a853]" />
              <span>Real-Life Legal Scenarios</span>
            </div>
            <h1 className="font-display mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Practice Everyday Indian Law Decisions
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Test your instincts across realistic Family, Cybercrime, Traffic, Consumer
              Rights, and Workplace situations—with instant plain-language guidance.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-2.5 text-center">
              <p className="text-lg font-bold text-white">
                {solvedIds.length}/{LEGAL_SCENARIOS.length}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Solved</p>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-2.5 text-center">
              <div className="flex items-center justify-center gap-1 text-lg font-bold text-[#f5dda0]">
                <Trophy className="h-4 w-4 text-[#d4a853]" />
                {earnedXp}
              </div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">XP Earned</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(['All', ...SCENARIO_CATEGORIES] as const).map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-slate-900 text-white dark:bg-[#d4a853] dark:text-[#070b14]'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-[#d4a853]/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Main Split View */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Scenario Selector List */}
        <aside className="space-y-2.5 lg:col-span-4">
          {filtered.map((item) => {
            const isActive = item.id === activeScenario.id;
            const isSolved = solvedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(item.id)}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  isActive
                    ? 'border-[#d4a853] bg-[#d4a853]/10 shadow-sm dark:bg-[#d4a853]/10'
                    : 'border-slate-200/80 bg-white hover:border-[#d4a853]/40 dark:border-slate-800 dark:bg-slate-900/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                    {item.category}
                  </span>
                  {isSolved ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      +{item.xp} XP
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </p>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {item.difficulty}
                </p>
              </button>
            );
          })}
        </aside>

        {/* Interactive Scenario Player */}
        <section className="safora-card p-6 lg:col-span-8 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-1 text-[11px] font-bold text-[#9a7024] dark:text-[#f5dda0]">
                {activeScenario.category}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {activeScenario.difficulty}
              </span>
              <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                +{activeScenario.xp} XP
              </span>
            </div>

            {selectedOption && (
              <button
                type="button"
                onClick={() => setSelectedOption(null)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Try again
              </button>
            )}
          </div>

          <h2 className="font-display mt-5 text-2xl font-semibold text-slate-900 dark:text-white">
            {activeScenario.title}
          </h2>

          <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200">
            {activeScenario.situation}
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Choose the best course of action:
          </p>

          <div className="mt-3 space-y-3">
            {activeScenario.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              let style =
                'border-slate-200 bg-white hover:border-[#d4a853]/60 dark:border-slate-700 dark:bg-slate-900/60';
              if (isSelected && opt.isCorrect) {
                style =
                  'border-emerald-500 bg-emerald-50/70 dark:border-emerald-500/60 dark:bg-emerald-500/10';
              } else if (isSelected && !opt.isCorrect) {
                style =
                  'border-rose-500 bg-rose-50/70 dark:border-rose-500/60 dark:bg-rose-500/10';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleChooseOption(opt.id, opt.isCorrect)}
                  className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left text-sm transition ${style}`}
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-300 text-xs font-bold uppercase text-slate-600 dark:border-slate-600 dark:text-slate-300">
                    {opt.id}
                  </span>
                  <span className="flex-1 text-slate-800 dark:text-slate-100">
                    {opt.label}
                  </span>
                  {isSelected &&
                    (opt.isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                    ) : (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                    ))}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Action Steps */}
          {chosen && (
            <div className="mt-6 space-y-4">
              <div
                className={`rounded-2xl border p-4 ${
                  chosen.isCorrect
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200'
                    : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                  {chosen.isCorrect ? (
                    <Sparkles className="h-4 w-4" />
                  ) : (
                    <ShieldAlert className="h-4 w-4" />
                  )}
                  {chosen.isCorrect ? 'Well Handled' : 'Not Quite Right'}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed">{chosen.feedback}</p>
              </div>

              <div className="rounded-2xl border border-[#d4a853]/25 bg-[#d4a853]/10 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                  <Scale className="h-3.5 w-3.5" />
                  Applicable Indian Law
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {activeScenario.applicableLaw}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/40">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Practical Next Steps
                </p>
                <ul className="mt-2.5 space-y-2">
                  {activeScenario.actionSteps.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4a853]" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
