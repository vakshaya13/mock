import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Clock,
  Scale,
  Search,
  Sparkles,
  X,
  CheckCircle2,
  Lightbulb,
} from 'lucide-react';
import { INDIAN_LAWS, IndianLaw, LAW_CATEGORIES, LawCategory } from '../data/indianLaws';

const SAVED_LAWS_KEY = 'casevia-saved-indian-laws';

function loadSavedIds(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_LAWS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export const LegalLibraryView: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<LawCategory | 'All' | 'Saved'>('All');
  const [savedIds, setSavedIds] = useState<string[]>(loadSavedIds);
  const [activeLaw, setActiveLaw] = useState<IndianLaw | null>(null);

  const toggleSave = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(SAVED_LAWS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const filteredLaws = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INDIAN_LAWS.filter((law) => {
      if (selectedCategory === 'Saved' && !savedIds.includes(law.id)) return false;
      if (
        selectedCategory !== 'All' &&
        selectedCategory !== 'Saved' &&
        law.category !== selectedCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        law.title.toLowerCase().includes(q) ||
        law.shortCode.toLowerCase().includes(q) ||
        law.category.toLowerCase().includes(q) ||
        law.summary.toLowerCase().includes(q) ||
        law.keyPoints.some((p) => p.toLowerCase().includes(q)) ||
        law.importantSections.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [search, selectedCategory, savedIds]);

  return (
    <div className="space-y-6 pb-10">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(212,168,83,0.4) 0%, rgba(7,11,20,0) 70%)',
          }}
        />
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
              <Scale className="h-3.5 w-3.5 text-[#d4a853]" />
              <span>Indian Legal Knowledge Library</span>
            </div>
            <h1 className="font-display mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Important Indian Laws, Explained Simply
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Plain-language guides covering constitutional rights, criminal justice reforms
              (BNS, BNSS, BSA), consumer protection, cyber safety, and everyday laws.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-2.5 text-center backdrop-blur-sm">
              <p className="text-lg font-bold text-white">{INDIAN_LAWS.length}</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Guides</p>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-2.5 text-center backdrop-blur-sm">
              <p className="text-lg font-bold text-[#f5dda0]">{savedIds.length}</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Saved</p>
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative z-10 mt-6 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search laws, articles, topics (e.g., Zero FIR, RTI, DPDP, Article 21)…"
            className="w-full rounded-2xl border border-slate-700/80 bg-[#070B14]/80 py-3 pl-11 pr-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#d4a853] focus:ring-4 focus:ring-[#d4a853]/15"
          />
        </div>
      </section>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(['All', 'Saved', ...LAW_CATEGORIES] as const).map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-slate-900 text-white dark:bg-[#d4a853] dark:text-[#070b14]'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-[#d4a853]/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {cat === 'Saved' ? `Saved (${savedIds.length})` : cat}
            </button>
          );
        })}
      </div>

      {/* Law Cards Grid */}
      {filteredLaws.length === 0 ? (
        <div className="safora-card flex flex-col items-center justify-center p-12 text-center">
          <BookOpen className="h-10 w-10 text-slate-300 dark:text-slate-600" />
          <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            No laws matched your filter
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Try clearing your search or choosing another category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredLaws.map((law) => {
            const isSaved = savedIds.includes(law.id);
            return (
              <article
                key={law.id}
                onClick={() => setActiveLaw(law)}
                className="safora-card group flex cursor-pointer flex-col justify-between p-5 transition hover:-translate-y-0.5 hover:border-[#d4a853]/50 hover:shadow-soft"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-1 text-[11px] font-bold text-[#9a7024] dark:text-[#f5dda0]">
                      {law.shortCode}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => toggleSave(law.id, e)}
                      aria-label={isSaved ? 'Remove bookmark' : 'Save law'}
                      className={`rounded-lg p-1.5 transition ${
                        isSaved
                          ? 'text-[#d4a853]'
                          : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <h2 className="mt-3.5 text-base font-bold text-slate-900 transition group-hover:text-[#9a7024] dark:text-white dark:group-hover:text-[#f5dda0]">
                    {law.title}
                  </h2>

                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {law.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-[11px] dark:border-slate-800">
                  <span className="font-semibold text-slate-500 dark:text-slate-400">
                    {law.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <Clock className="h-3 w-3" />
                    {law.readTime}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      {activeLaw && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="law-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveLaw(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#d4a853]/30 bg-white p-6 shadow-2xl dark:bg-[#0c1220] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-1 text-xs font-bold text-[#9a7024] dark:text-[#f5dda0]">
                    {activeLaw.shortCode}
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {activeLaw.category} · {activeLaw.readTime}
                  </span>
                </div>
                <h2
                  id="law-modal-title"
                  className="font-display mt-3 text-2xl font-semibold text-slate-900 dark:text-white"
                >
                  {activeLaw.title}
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close guide"
                onClick={() => setActiveLaw(null)}
                className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  In Simple Words
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {activeLaw.summary}
                </p>
              </div>

              <div className="rounded-2xl border border-[#d4a853]/25 bg-[#d4a853]/10 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Why It Matters To You
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  {activeLaw.whyItMatters}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Takeaways
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {activeLaw.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                  Everyday Example
                </div>
                <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {activeLaw.everydayExample}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Important Sections &amp; Terms
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeLaw.importantSections.map((sec) => (
                    <span
                      key={sec}
                      className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={(e) => toggleSave(activeLaw.id, e)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#d4a853] dark:border-slate-700 dark:text-slate-200"
              >
                <Bookmark
                  className="h-3.5 w-3.5 text-[#d4a853]"
                  fill={savedIds.includes(activeLaw.id) ? 'currentColor' : 'none'}
                />
                {savedIds.includes(activeLaw.id) ? 'Saved' : 'Save for Later'}
              </button>
              <button
                type="button"
                onClick={() => setActiveLaw(null)}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-[#d4a853] dark:text-[#070b14]"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
