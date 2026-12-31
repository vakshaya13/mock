import React from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Flame,
  Lock,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { getDatabaseSnapshot } from '../utils/caseviaDb';
import { AuthSession } from '../utils/auth';

interface AchievementsViewProps {
  user: AuthSession;
}

interface BadgeDef {
  id: string;
  title: string;
  description: string;
  milestone: string;
  icon: React.FC<{ className?: string }>;
  checkUnlocked: (snap: ReturnType<typeof getDatabaseSnapshot>) => boolean;
}

const BADGES: BadgeDef[] = [
  {
    id: 'b-initiate',
    title: 'Casevia Initiate',
    description: 'Create your secure Casevia account and begin your legal awareness journey.',
    milestone: 'Account Created',
    icon: Sparkles,
    checkUnlocked: () => true,
  },
  {
    id: 'b-first-scenario',
    title: 'Decision Maker',
    description: 'Solve your first real-life Indian legal scenario correctly.',
    milestone: '1 Scenario Solved',
    icon: Compass,
    checkUnlocked: (s) => s.solvedScenarioIds.length >= 1,
  },
  {
    id: 'b-law-scholar',
    title: 'Constitution Reader',
    description: 'Bookmark at least 3 Indian law guides in the Knowledge Library.',
    milestone: '3 Laws Saved',
    icon: BookOpen,
    checkUnlocked: (s) => s.savedLawIds.length >= 3,
  },
  {
    id: 'b-cyber-guardian',
    title: 'Cyber Guardian',
    description: 'Complete at least 4 items on your Cyber Hygiene Checklist.',
    milestone: '4 Cyber Habits Checked',
    icon: ShieldCheck,
    checkUnlocked: (s) => s.cyberChecklist.length >= 4,
  },
  {
    id: 'b-quiz-ace',
    title: 'Legal Quiz Ace',
    description: 'Score 75% or higher on the Multiple-Choice Legal Decision Quiz.',
    milestone: '75%+ Quiz Accuracy',
    icon: Trophy,
    checkUnlocked: (s) => s.quizAttempts.some((a) => a.accuracy >= 75),
  },
  {
    id: 'b-master-counsel',
    title: 'Master of Everyday Law',
    description: 'Solve 5+ scenarios and accumulate 750+ total learning XP.',
    milestone: '5 Scenarios & 750 XP',
    icon: Award,
    checkUnlocked: (s) => s.solvedScenarioIds.length >= 5 && s.totalXp >= 750,
  },
];

export const AchievementsView: React.FC<AchievementsViewProps> = ({ user }) => {
  const snap = getDatabaseSnapshot(user.name);
  const unlockedCount = BADGES.filter((b) => b.checkUnlocked(snap)).length;

  return (
    <div className="space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
              <Award className="h-3.5 w-3.5 text-[#d4a853]" />
              <span>CASEVIA Achievement Badges</span>
            </div>
            <h1 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
              Milestones &amp; Recognition
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Earn badges as you explore Indian laws, solve real-life scenarios, ace quizzes,
              and strengthen your cyber hygiene.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-2.5 text-center">
              <p className="text-xl font-bold text-[#f5dda0]">
                {unlockedCount}/{BADGES.length}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Unlocked
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-2.5 text-center">
              <p className="flex items-center justify-center gap-1 text-xl font-bold text-amber-300">
                <Flame className="h-4 w-4" />
                {snap.totalXp}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">XP</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {BADGES.map((badge) => {
          const unlocked = badge.checkUnlocked(snap);
          const Icon = badge.icon;
          return (
            <article
              key={badge.id}
              className={`safora-card flex flex-col justify-between p-6 transition ${
                unlocked
                  ? 'border-[#d4a853]/50 shadow-soft'
                  : 'opacity-75'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                      unlocked
                        ? 'border-[#d4a853]/40 bg-gradient-to-br from-[#d4a853]/25 to-[#d4a853]/5 text-[#9a7024] dark:text-[#f5dda0]'
                        : 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800'
                    }`}
                  >
                    {unlocked ? <Icon className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      unlocked
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {unlocked ? 'Unlocked' : 'Locked'}
                  </span>
                </div>

                <h2 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {badge.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {badge.description}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3 text-[11px] font-semibold text-[#9a7024] dark:border-slate-800 dark:text-[#f5dda0]">
                Milestone: {badge.milestone}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
