import React from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { LEGAL_SCENARIOS, SCENARIO_CATEGORIES } from '../data/legalScenarios';
import { INDIAN_LAWS } from '../data/indianLaws';
import { getDatabaseSnapshot } from '../utils/caseviaDb';
import { AuthSession } from '../utils/auth';

interface ProgressTrackerViewProps {
  user: AuthSession;
}

export const ProgressTrackerView: React.FC<ProgressTrackerViewProps> = ({ user }) => {
  const snap = getDatabaseSnapshot(user.name);
  const solvedCount = snap.solvedScenarioIds.length;
  const totalScenarios = LEGAL_SCENARIOS.length;
  const scenarioPct = Math.round((solvedCount / totalScenarios) * 100);

  const avgQuizAccuracy =
    snap.quizAttempts.length > 0
      ? Math.round(
          snap.quizAttempts.reduce((s, a) => s + a.accuracy, 0) /
            snap.quizAttempts.length
        )
      : 0;

  const bestQuizAccuracy =
    snap.quizAttempts.length > 0
      ? Math.max(...snap.quizAttempts.map((a) => a.accuracy))
      : 0;

  const categoryProgress = SCENARIO_CATEGORIES.map((cat) => {
    const items = LEGAL_SCENARIOS.filter((s) => s.category === cat);
    const done = items.filter((s) => snap.solvedScenarioIds.includes(s.id)).length;
    return {
      category: cat,
      done,
      total: items.length,
      pct: items.length > 0 ? Math.round((done / items.length) * 100) : 0,
    };
  });

  return (
    <div className="space-y-6 pb-10">
      {/* Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
          <TrendingUp className="h-3.5 w-3.5 text-[#d4a853]" />
          <span>Progress Tracker</span>
        </div>
        <h1 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
          Your Legal Learning Journey
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Track completed real-life scenarios, multiple-choice quiz scores, saved laws,
          and overall mastery across Indian legal domains.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400">Scenarios Solved</p>
            <p className="mt-1 text-2xl font-bold text-white">
              {solvedCount}/{totalScenarios}
            </p>
            <p className="mt-0.5 text-[11px] text-[#f5dda0]">{scenarioPct}% complete</p>
          </div>
          <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400">Best Quiz Score</p>
            <p className="mt-1 text-2xl font-bold text-emerald-300">
              {bestQuizAccuracy}%
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Avg {avgQuizAccuracy}% ({snap.quizAttempts.length} runs)
            </p>
          </div>
          <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400">Total XP Earned</p>
            <p className="mt-1 flex items-center gap-1.5 text-2xl font-bold text-[#f5dda0]">
              <Trophy className="h-5 w-5 text-[#d4a853]" />
              {snap.totalXp}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              {snap.savedLawIds.length}/{INDIAN_LAWS.length} laws saved
            </p>
          </div>
          <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400">Active Streak</p>
            <p className="mt-1 flex items-center gap-1.5 text-2xl font-bold text-amber-300">
              <Flame className="h-5 w-5" />
              {snap.streakDays}d
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              {snap.journalCount} journal notes
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Category Mastery */}
        <section className="safora-card p-6 lg:col-span-6">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Award className="h-5 w-5 text-[#d4a853]" />
            Scenario Completion by Category
          </div>
          <div className="mt-5 space-y-4">
            {categoryProgress.map((cat) => (
              <div key={cat.category}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {cat.category}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {cat.done} / {cat.total} ({cat.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#b8862d] via-[#d4a853] to-[#f5dda0]"
                    style={{ width: `${cat.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Quiz Scores */}
        <section className="safora-card p-6 lg:col-span-6">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <ClipboardCheck className="h-5 w-5 text-emerald-500" />
            Recent Quiz History
          </div>

          {snap.quizAttempts.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-200 p-8 text-center dark:border-slate-700">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                No quiz attempts recorded yet
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Complete a Multiple-Choice Legal Quiz to track your accuracy and XP over time.
              </p>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {snap.quizAttempts.slice(0, 6).map((attempt) => (
                <li
                  key={attempt.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {attempt.score}/{attempt.total} Correct ({attempt.accuracy}%)
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {attempt.date}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#d4a853]/15 px-2.5 py-1 text-xs font-bold text-[#9a7024] dark:text-[#f5dda0]">
                    +{attempt.xpEarned} XP
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
