import React, { useState } from 'react';
import { CheckCircle2, Eye, Sparkles, XCircle } from 'lucide-react';

interface LegalMyth {
  id: string;
  category: string;
  myth: string;
  fact: string;
  lawRef: string;
}

const LEGAL_MYTHS: LegalMyth[] = [
  {
    id: 'm1',
    category: 'Police & FIR',
    myth: 'You can only file an FIR at the police station where the crime happened.',
    fact: 'Under Zero FIR rules (BNSS 2023), you can register a cognizable offence at ANY police station in India. They must record it and transfer it to the correct jurisdiction.',
    lawRef: 'BNSS, 2023 — Zero FIR',
  },
  {
    id: 'm2',
    category: 'Traffic',
    myth: 'Traffic police can legally reject DigiLocker or mParivahan documents.',
    fact: 'Digital Driving Licences, RC, and Insurance shown inside the official DigiLocker or mParivahan apps are legally valid nationwide at par with physical originals.',
    lawRef: 'Motor Vehicles Rules & IT Act, 2000',
  },
  {
    id: 'm3',
    category: 'Consumer Rights',
    myth: 'If an online store writes “No Return / No Refund”, you have zero recourse for a damaged item.',
    fact: 'A “no return” label cannot override your statutory right to receive a safe, defect-free product. You can seek replacement or refund via the National Consumer Helpline (1915) or e-Daakhil.',
    lawRef: 'Consumer Protection Act, 2019',
  },
  {
    id: 'm4',
    category: 'Road Safety',
    myth: 'If you help a road accident victim, police will detain you and hospitals will bill you.',
    fact: 'Good Samaritans are legally protected from civil/criminal liability, harassment, and forced medical payments when helping accident victims in good faith.',
    lawRef: 'Motor Vehicles Act (Amended 2019) — Section 134A',
  },
  {
    id: 'm5',
    category: 'Family & Home',
    myth: 'A woman has no right to stay in the matrimonial home if the deed is in her in-laws’ name.',
    fact: 'Under the Domestic Violence Act 2005, a woman has the right to reside in the shared household regardless of whose name is on the property title.',
    lawRef: 'PWDVA, 2005 — Section 17',
  },
  {
    id: 'm6',
    category: 'Workplace',
    myth: 'Only massive corporations with 500+ staff need a sexual harassment committee.',
    fact: 'Every workplace in India with 10 or more employees must constitute an Internal Committee (IC) under the PoSH Act, 2013.',
    lawRef: 'PoSH Act, 2013',
  },
];

export const LegalMythBusterView: React.FC = () => {
  const [revealed, setRevealed] = useState<string[]>([LEGAL_MYTHS[0].id]);

  const toggle = (id: string) => {
    setRevealed((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
          <Sparkles className="h-3.5 w-3.5 text-[#d4a853]" />
          <span>Legal Myth Buster</span>
        </div>
        <h1 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
          Common Legal Myths vs. Actual Facts
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Tap any misconception below to reveal the real legal truth under Indian law.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {LEGAL_MYTHS.map((item) => {
          const isOpen = revealed.includes(item.id);
          return (
            <article key={item.id} className="safora-card flex flex-col justify-between p-6">
              <div>
                <span className="rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                  {item.category}
                </span>

                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/70 p-3.5 text-sm text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-300">
                      Myth
                    </p>
                    <p className="mt-0.5 font-medium">{item.myth}</p>
                  </div>
                </div>

                {isOpen ? (
                  <div className="mt-3 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-sm text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        Fact
                      </p>
                      <p className="mt-0.5 leading-relaxed">{item.fact}</p>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#d4a853]/40 bg-[#d4a853]/10 py-2.5 text-xs font-semibold text-[#9a7024] transition hover:bg-[#d4a853]/20 dark:text-[#f5dda0]"
                  >
                    <Eye className="h-4 w-4" />
                    Reveal the Legal Fact
                  </button>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>{item.lawRef}</span>
                {isOpen && (
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    className="text-[#9a7024] hover:underline dark:text-[#f5dda0]"
                  >
                    Hide
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
