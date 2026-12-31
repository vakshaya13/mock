import React, { useMemo, useState } from 'react';
import { BookOpen, Compass, Search, Scale } from 'lucide-react';
import { INDIAN_LAWS } from '../data/indianLaws';
import { LEGAL_SCENARIOS } from '../data/legalScenarios';

interface SearchResult {
  id: string;
  type: 'Law Guide' | 'Scenario';
  title: string;
  category: string;
  snippet: string;
}

export const SmartSearchView: React.FC = () => {
  const [query, setQuery] = useState('');

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const lawItems: SearchResult[] = INDIAN_LAWS.map((law) => ({
      id: `law-${law.id}`,
      type: 'Law Guide',
      title: `${law.title} (${law.shortCode})`,
      category: law.category,
      snippet: law.summary,
    }));
    const scenarioItems: SearchResult[] = LEGAL_SCENARIOS.map((sc) => ({
      id: `sc-${sc.id}`,
      type: 'Scenario',
      title: sc.title,
      category: sc.category,
      snippet: sc.situation,
    }));
    const all = [...lawItems, ...scenarioItems];
    if (!q) return all.slice(0, 8);
    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
          <Search className="h-3.5 w-3.5 text-[#d4a853]" />
          <span>Smart Legal Search</span>
        </div>
        <h1 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
          Find Laws, Rights &amp; Scenarios Instantly
        </h1>
        <div className="relative mt-5 max-w-2xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search anything (e.g., Zero FIR, UPI, DigiLocker, PoSH, RTI, Article 21)…"
            className="w-full rounded-2xl border border-slate-700/80 bg-[#070B14]/80 py-3.5 pl-11 pr-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#d4a853] focus:ring-4 focus:ring-[#d4a853]/15"
          />
        </div>
      </section>

      <div className="space-y-3">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Showing {results.length} result{results.length === 1 ? '' : 's'}
        </p>
        {results.map((item) => (
          <article key={item.id} className="safora-card p-5 transition hover:border-[#d4a853]/45">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                {item.type === 'Law Guide' ? (
                  <BookOpen className="h-3 w-3" />
                ) : (
                  <Compass className="h-3 w-3" />
                )}
                {item.type}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <Scale className="h-3 w-3 text-[#d4a853]" />
                {item.category}
              </span>
            </div>
            <h2 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
              {item.title}
            </h2>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {item.snippet}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};
