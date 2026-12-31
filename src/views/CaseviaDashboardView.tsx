import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  Gavel,
  Globe,
  Lightbulb,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { AuthSession } from '../utils/auth';

interface CaseviaDashboardViewProps {
  user: AuthSession;
  onNavigate?: (module: string) => void;
}

interface DailyChallenge {
  id: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  xp: number;
  duration: string;
  completed: boolean;
}

interface LegalCategory {
  id: string;
  name: string;
  description: string;
  modules: number;
  completedModules: number;
  icon: React.FC<{ className?: string }>;
  accent: string;
  tag: string;
}

const INITIAL_CHALLENGES: DailyChallenge[] = [
  {
    id: 'ch-1',
    title: 'Spot the Invalid Consideration Clause',
    category: 'Contract Law',
    difficulty: 'Intermediate',
    xp: 120,
    duration: '5 min',
    completed: true,
  },
  {
    id: 'ch-2',
    title: 'First Amendment Scrutiny Rapid Quiz',
    category: 'Constitutional Law',
    difficulty: 'Advanced',
    xp: 180,
    duration: '8 min',
    completed: false,
  },
  {
    id: 'ch-3',
    title: 'Chain of Custody Evidence Scenario',
    category: 'Criminal Procedure',
    difficulty: 'Beginner',
    xp: 90,
    duration: '4 min',
    completed: false,
  },
  {
    id: 'ch-4',
    title: 'Fair Use vs. Infringement Case Brief',
    category: 'Intellectual Property',
    difficulty: 'Intermediate',
    xp: 150,
    duration: '7 min',
    completed: false,
  },
];

const LEGAL_CATEGORIES: LegalCategory[] = [
  {
    id: 'constitutional',
    name: 'Constitutional Law',
    description: 'Separation of powers, judicial review, and fundamental rights.',
    modules: 18,
    completedModules: 14,
    icon: Scale,
    accent: 'from-amber-500/20 to-amber-500/5 text-amber-600 dark:text-amber-300',
    tag: 'Core',
  },
  {
    id: 'contracts',
    name: 'Contract Law',
    description: 'Offer, acceptance, consideration, breach, and equitable remedies.',
    modules: 22,
    completedModules: 19,
    icon: BookOpen,
    accent: 'from-emerald-500/20 to-emerald-500/5 text-emerald-600 dark:text-emerald-300',
    tag: 'Popular',
  },
  {
    id: 'criminal',
    name: 'Criminal Procedure',
    description: 'Due process, search & seizure, indictments, and trial rights.',
    modules: 16,
    completedModules: 10,
    icon: Gavel,
    accent: 'from-rose-500/20 to-rose-500/5 text-rose-600 dark:text-rose-300',
    tag: 'Core',
  },
  {
    id: 'corporate',
    name: 'Corporate & M&A',
    description: 'Fiduciary duties, governance, securities, and deal structuring.',
    modules: 14,
    completedModules: 7,
    icon: Briefcase,
    accent: 'from-sky-500/20 to-sky-500/5 text-sky-600 dark:text-sky-300',
    tag: 'Practice',
  },
  {
    id: 'ip',
    name: 'Intellectual Property',
    description: 'Patents, trademarks, copyrights, and trade secret protection.',
    modules: 12,
    completedModules: 8,
    icon: Lightbulb,
    accent: 'from-violet-500/20 to-violet-500/5 text-violet-600 dark:text-violet-300',
    tag: 'Trending',
  },
  {
    id: 'international',
    name: 'International Law',
    description: 'Treaties, arbitration, jurisdiction, and cross-border compliance.',
    modules: 10,
    completedModules: 3,
    icon: Globe,
    accent: 'from-teal-500/20 to-teal-500/5 text-teal-600 dark:text-teal-300',
    tag: 'Elective',
  },
];

const WEEKLY_ACTIVITY = [
  { day: 'Mon', minutes: 35 },
  { day: 'Tue', minutes: 52 },
  { day: 'Wed', minutes: 28 },
  { day: 'Thu', minutes: 64 },
  { day: 'Fri', minutes: 48 },
  { day: 'Sat', minutes: 22 },
  { day: 'Sun', minutes: 40 },
];

export const CaseviaDashboardView: React.FC<CaseviaDashboardViewProps> = ({
  user,
}) => {
  const [challenges, setChallenges] = useState<DailyChallenge[]>(INITIAL_CHALLENGES);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const firstName = useMemo(
    () => user.name.trim().split(' ')[0] || 'Counsel',
    [user.name]
  );

  const toggleChallenge = (id: string) => {
    setChallenges((prev) =>
      prev.map((ch) => (ch.id === id ? { ...ch, completed: !ch.completed } : ch))
    );
  };

  const completedToday = challenges.filter((c) => c.completed).length;
  const earnedXp = challenges
    .filter((c) => c.completed)
    .reduce((sum, c) => sum + c.xp, 0);
  const totalChallengeXp = challenges.reduce((sum, c) => sum + c.xp, 0);

  const totalModules = LEGAL_CATEGORIES.reduce((s, c) => s + c.modules, 0);
  const completedModules = LEGAL_CATEGORIES.reduce(
    (s, c) => s + c.completedModules,
    0
  );
  const overallProgress = Math.round((completedModules / totalModules) * 100);
  const maxMinutes = Math.max(...WEEKLY_ACTIVITY.map((d) => d.minutes));

  const visibleCategories =
    selectedCategory === 'all'
      ? LEGAL_CATEGORIES
      : LEGAL_CATEGORIES.filter((c) => c.id === selectedCategory);

  const difficultyStyles: Record<DailyChallenge['difficulty'], string> = {
    Beginner:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30',
    Intermediate:
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30',
    Advanced:
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/30',
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Personalized Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full opacity-40"
          style={{
            background:
              'radial-gradient(circle, rgba(212,168,83,0.35) 0%, rgba(7,11,20,0) 70%)',
          }}
        />
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
              <Sparkles className="h-3.5 w-3.5 text-[#d4a853]" />
              <span>Personalized Legal Workspace</span>
            </div>
            <h1 className="font-display mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Welcome back, {firstName}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              You have completed{' '}
              <span className="font-semibold text-[#f5dda0]">
                {completedModules} of {totalModules}
              </span>{' '}
              legal modules ({overallProgress}% mastery). Finish today&apos;s
              challenges to keep your 12-day study streak alive.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-3 text-center backdrop-blur-sm">
              <div className="mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-300">
                <Flame className="h-4 w-4" />
              </div>
              <p className="text-lg font-bold text-white">12d</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Streak
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-3 text-center backdrop-blur-sm">
              <div className="mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-300">
                <Trophy className="h-4 w-4" />
              </div>
              <p className="text-lg font-bold text-white">{2480 + earnedXp}</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Total XP
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-3 text-center backdrop-blur-sm">
              <div className="mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-lg bg-[#d4a853]/15 text-[#f5dda0]">
                <Award className="h-4 w-4" />
              </div>
              <p className="text-lg font-bold text-white">{overallProgress}%</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Mastery
              </p>
            </div>
          </div>
        </div>

        {/* Overall Mastery Progress Bar */}
        <div className="relative z-10 mt-6">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-300">
              Overall Learning Progress
            </span>
            <span className="font-semibold text-[#f5dda0]">
              {overallProgress}% Complete
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#b8862d] via-[#d4a853] to-[#f5dda0] transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
      </section>

      {/* Main Grid: Daily Challenges + Weekly Study Activity */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Daily Challenges */}
        <section className="safora-card p-6 xl:col-span-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
                <Target className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Daily Challenges
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {completedToday} of {challenges.length} completed · {earnedXp} /{' '}
                  {totalChallengeXp} XP earned today
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-xs font-semibold text-[#9a7024] dark:text-[#f5dda0]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Daily Bonus Ready
            </span>
          </div>

          <div className="space-y-3">
            {challenges.map((ch) => (
              <div
                key={ch.id}
                className={`group flex flex-col justify-between gap-3 rounded-2xl border p-4 transition sm:flex-row sm:items-center ${
                  ch.completed
                    ? 'border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-500/25 dark:bg-emerald-500/5'
                    : 'border-slate-200/80 bg-slate-50/50 hover:border-[#d4a853]/50 dark:border-slate-800 dark:bg-slate-950/40'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => toggleChallenge(ch.id)}
                    aria-label={
                      ch.completed
                        ? `Mark "${ch.title}" incomplete`
                        : `Complete "${ch.title}"`
                    }
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                      ch.completed
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : 'border-slate-300 bg-white text-transparent hover:border-[#d4a853] dark:border-slate-600 dark:bg-slate-900'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        ch.completed
                          ? 'text-slate-500 line-through dark:text-slate-400'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {ch.title}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-slate-600 dark:text-slate-300">
                        {ch.category}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {ch.duration}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${difficultyStyles[ch.difficulty]}`}
                      >
                        {ch.difficulty}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span className="rounded-lg bg-amber-500/10 px-2.5 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">
                    +{ch.xp} XP
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleChallenge(ch.id)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                      ch.completed
                        ? 'border border-emerald-200 bg-emerald-100/70 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300'
                        : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-[#d4a853] dark:text-[#070b14] dark:hover:brightness-105'
                    }`}
                  >
                    {ch.completed ? 'Completed' : 'Start'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Weekly Learning Activity */}
        <section className="safora-card flex flex-col justify-between p-6 xl:col-span-4">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Weekly Study Time
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  289 minutes logged this week
                </p>
              </div>
            </div>

            <div className="mt-6 flex h-44 items-end justify-between gap-2 px-1">
              {WEEKLY_ACTIVITY.map((entry) => {
                const heightPct = Math.max(
                  14,
                  Math.round((entry.minutes / maxMinutes) * 100)
                );
                return (
                  <div
                    key={entry.day}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      {entry.minutes}m
                    </span>
                    <div className="flex h-32 w-full items-end overflow-hidden rounded-xl bg-slate-100 p-1 dark:bg-slate-800/70">
                      <div
                        className="w-full rounded-lg bg-gradient-to-t from-[#9e7328] via-[#d4a853] to-[#f5dda0] transition-all duration-500"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      {entry.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Up Next Recommended
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Contract Law · Module 20: Anticipatory Repudiation &amp; Remedies
            </p>
            <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#9a7024] dark:text-[#f5dda0]">
              <span>Resume lesson</span>
              <ChevronRight className="h-4 w-4" />
            </div>
          </div>
        </section>
      </div>

      {/* Legal Categories */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Legal Categories
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Track your progress across core practice areas and electives.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                selectedCategory === 'all'
                  ? 'bg-slate-900 text-white dark:bg-[#d4a853] dark:text-[#070b14]'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              All Areas
            </button>
            {LEGAL_CATEGORIES.slice(0, 3).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 text-white dark:bg-[#d4a853] dark:text-[#070b14]'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {cat.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleCategories.map((cat) => {
            const Icon = cat.icon;
            const pct = Math.round((cat.completedModules / cat.modules) * 100);
            return (
              <article
                key={cat.id}
                className="safora-card group flex flex-col justify-between p-5 transition hover:-translate-y-0.5 hover:border-[#d4a853]/40 hover:shadow-soft"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {cat.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-500 dark:text-slate-400">
                      {cat.completedModules} / {cat.modules} modules
                    </span>
                    <span className="font-bold text-slate-800 dark:text-[#f5dda0]">
                      {pct}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#9e7328] via-[#d4a853] to-[#f5dda0] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
