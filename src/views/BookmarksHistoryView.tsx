import React from 'react';
import { Bookmark, CheckCircle2, History } from 'lucide-react';
import { INDIAN_LAWS } from '../data/indianLaws';
import { LEGAL_SCENARIOS } from '../data/legalScenarios';

function loadList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export const BookmarksHistoryView: React.FC = () => {
  const savedLawIds = loadList('casevia-saved-indian-laws');
  const solvedScenarioIds = loadList('casevia-solved-scenarios');

  const savedLaws = INDIAN_LAWS.filter((l) => savedLawIds.includes(l.id));
  const solvedScenarios = LEGAL_SCENARIOS.filter((s) => solvedScenarioIds.includes(s.id));

  return (
    <div className="space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
          <History className="h-3.5 w-3.5 text-[#d4a853]" />
          <span>Bookmarks &amp; History</span>
        </div>
        <h1 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
          Revisit Saved Laws &amp; Explored Scenarios
        </h1>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="safora-card p-6">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Bookmark className="h-5 w-5 text-[#d4a853]" />
            Saved Indian Laws ({savedLaws.length})
          </div>
          {savedLaws.length === 0 ? (
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              No laws bookmarked yet. Visit the Indian Legal Library and tap the bookmark icon on any guide.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {savedLaws.map((law) => (
                <li
                  key={law.id}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                    {law.shortCode} · {law.category}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    {law.title}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="safora-card p-6">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            Completed Scenarios ({solvedScenarios.length})
          </div>
          {solvedScenarios.length === 0 ? (
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              No scenarios solved yet. Practice inside Real-Life Legal Scenarios to build your history.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {solvedScenarios.map((sc) => (
                <li
                  key={sc.id}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                    {sc.category} · +{sc.xp} XP
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    {sc.title}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
