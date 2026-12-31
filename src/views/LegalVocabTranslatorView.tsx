import React, { useMemo, useState } from 'react';
import { ArrowRight, BookText, Search } from 'lucide-react';

interface VocabTerm {
  term: string;
  simpleEnglish: string;
  example: string;
}

const VOCAB_TERMS: VocabTerm[] = [
  {
    term: 'Habeas Corpus',
    simpleEnglish: '“Produce the body” — a court order requiring police or authorities to bring an arrested person before a judge to check if the detention is legal.',
    example: 'A family filed a Habeas Corpus petition when their relative was detained without explanation.',
  },
  {
    term: 'Prima Facie',
    simpleEnglish: '“At first look” — enough early evidence to believe something is true unless disproved later.',
    example: 'The CCTV clip gave the judge a prima facie reason to continue the inquiry.',
  },
  {
    term: 'Suo Motu',
    simpleEnglish: '“On its own motion” — when a court starts investigating an important public issue without anyone filing a formal complaint.',
    example: 'The High Court took suo motu notice of severe waterlogging after reading news reports.',
  },
  {
    term: 'Affidavit',
    simpleEnglish: 'A written statement of facts that you sign and swear is true under oath.',
    example: 'Students often submit a simple affidavit confirming they have not engaged in ragging.',
  },
  {
    term: 'Cognizable Offence',
    simpleEnglish: 'A serious crime where police can register an FIR and begin investigating without waiting for a court’s permission.',
    example: 'Theft, robbery, and serious assault are cognizable offences.',
  },
  {
    term: 'Bona Fide',
    simpleEnglish: '“In good faith” — honest, genuine, and without any intention to cheat or deceive.',
    example: 'A bona fide buyer purchased the car honestly without knowing it was disputed.',
  },
  {
    term: 'Sub Judice',
    simpleEnglish: 'A case currently being decided by a court, so public discussion should avoid trying to unfairly influence the judge.',
    example: 'The official declined to comment on details because the matter is sub judice.',
  },
  {
    term: 'Tort',
    simpleEnglish: 'A civil wrong (other than a broken contract) where someone’s carelessness or action causes you harm, allowing you to claim compensation.',
    example: 'Negligence causing an accidental injury is commonly handled as a tort.',
  },
];

export const LegalVocabTranslatorView: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return VOCAB_TERMS;
    return VOCAB_TERMS.filter(
      (v) =>
        v.term.toLowerCase().includes(q) ||
        v.simpleEnglish.toLowerCase().includes(q) ||
        v.example.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
          <BookText className="h-3.5 w-3.5 text-[#d4a853]" />
          <span>Legal Vocabulary Translator</span>
        </div>
        <h1 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
          Complex Legal Terms in Easy English
        </h1>
        <div className="relative mt-5 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Translate a legal term (e.g., Habeas Corpus, Affidavit, Tort)…"
            className="w-full rounded-2xl border border-slate-700/80 bg-[#070B14]/80 py-3 pl-11 pr-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#d4a853]"
          />
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((item) => (
          <article key={item.term} className="safora-card p-5">
            <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <span>{item.term}</span>
              <ArrowRight className="h-4 w-4 text-[#d4a853]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                Easy English
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {item.simpleEnglish}
            </p>
            <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600 dark:bg-slate-950/50 dark:text-slate-400">
              <strong className="text-slate-700 dark:text-slate-200">Example:</strong>{' '}
              {item.example}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};
