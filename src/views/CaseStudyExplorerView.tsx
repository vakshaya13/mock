import React, { useState } from 'react';
import { BookOpen, Landmark, Scale, X } from 'lucide-react';

interface LandmarkCase {
  id: string;
  name: string;
  year: string;
  topic: string;
  issue: string;
  ruling: string;
  whyItMatters: string;
}

const LANDMARK_CASES: LandmarkCase[] = [
  {
    id: 'c-puttaswamy',
    name: 'K.S. Puttaswamy v. Union of India',
    year: '2017',
    topic: 'Right to Privacy',
    issue: 'Whether Indian citizens have a fundamental right to privacy under the Constitution.',
    ruling:
      'A 9-judge Supreme Court bench unanimously held that the Right to Privacy is a fundamental right protected under Article 21.',
    whyItMatters:
      'Formed the foundation for India’s modern data protection framework (DPDP Act, 2023) and protects personal data from arbitrary intrusion.',
  },
  {
    id: 'c-kesavananda',
    name: 'Kesavananda Bharati v. State of Kerala',
    year: '1973',
    topic: 'Basic Structure Doctrine',
    issue: 'Whether Parliament has unlimited power to amend any part of the Constitution.',
    ruling:
      'Parliament can amend the Constitution, but it cannot destroy its “Basic Structure” (such as democracy, judicial review, and fundamental rights).',
    whyItMatters:
      'Safeguards the core identity of India’s Constitution against extreme political changes.',
  },
  {
    id: 'c-maneka',
    name: 'Maneka Gandhi v. Union of India',
    year: '1978',
    topic: 'Personal Liberty (Article 21)',
    issue: 'Whether the government can restrict personal liberty (like impounding a passport) without a fair procedure.',
    ruling:
      'Any law limiting life or liberty must be “just, fair, and reasonable”—not arbitrary or unfair.',
    whyItMatters:
      'Greatly expanded Article 21 to protect human dignity, fair trials, and travel rights.',
  },
  {
    id: 'c-vishaka',
    name: 'Vishaka v. State of Rajasthan',
    year: '1997',
    topic: 'Workplace Safety',
    issue: 'How to protect women from sexual harassment at work in the absence of a specific statute.',
    ruling:
      'The Supreme Court laid down mandatory “Vishaka Guidelines” requiring employers to prevent and address workplace harassment.',
    whyItMatters:
      'Directly led to the Sexual Harassment of Women at Workplace (PoSH) Act, 2013.',
  },
];

export const CaseStudyExplorerView: React.FC = () => {
  const [selected, setSelected] = useState<LandmarkCase | null>(null);

  return (
    <div className="space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
          <Landmark className="h-3.5 w-3.5 text-[#d4a853]" />
          <span>Case Study Explorer</span>
        </div>
        <h1 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
          Important Indian Court Cases, Simplified
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Explore landmark Supreme Court judgments explained in simple, educational English.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {LANDMARK_CASES.map((item) => (
          <article
            key={item.id}
            onClick={() => setSelected(item)}
            className="safora-card cursor-pointer p-6 transition hover:-translate-y-0.5 hover:border-[#d4a853]/50 hover:shadow-soft"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-1 text-[11px] font-bold text-[#9a7024] dark:text-[#f5dda0]">
                {item.topic}
              </span>
              <span className="text-xs font-semibold text-slate-400">{item.year}</span>
            </div>
            <h2 className="font-display mt-3 text-xl font-semibold text-slate-900 dark:text-white">
              {item.name}
            </h2>
            <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
              {item.ruling}
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9a7024] dark:text-[#f5dda0]">
              <BookOpen className="h-3.5 w-3.5" />
              Read case breakdown
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-xl rounded-3xl border border-[#d4a853]/30 bg-white p-6 shadow-2xl dark:bg-[#0c1220] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-1 text-xs font-bold text-[#9a7024] dark:text-[#f5dda0]">
                  {selected.topic} · {selected.year}
                </span>
                <h2 className="font-display mt-3 text-2xl font-semibold text-slate-900 dark:text-white">
                  {selected.name}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelected(null)}
                className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Core Issue
                </p>
                <p className="mt-1 text-slate-700 dark:text-slate-200">{selected.issue}</p>
              </div>
              <div className="rounded-2xl border border-[#d4a853]/25 bg-[#d4a853]/10 p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                  <Scale className="h-3.5 w-3.5" />
                  Supreme Court Ruling
                </div>
                <p className="mt-1 text-slate-800 dark:text-slate-100">{selected.ruling}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Why It Matters Today
                </p>
                <p className="mt-1 text-slate-700 dark:text-slate-200">
                  {selected.whyItMatters}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
