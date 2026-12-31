import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  PhoneCall,
  Scale,
  Search,
  ShieldCheck,
} from 'lucide-react';

interface RightsCard {
  id: string;
  situation: string;
  category: string;
  keywords: string[];
  rights: string[];
  lawRef: string;
  helpline?: string;
}

const SITUATION_RIGHTS: RightsCard[] = [
  {
    id: 'rt-police',
    situation: 'If Stopped, Questioned, or Arrested by Police',
    category: 'Police & Arrest',
    keywords: ['police', 'arrest', 'fir', 'zero fir', 'bail', 'custody', 'station'],
    rights: [
      'Right to know the exact grounds of arrest immediately.',
      'Right to inform a family member or friend about your arrest.',
      'Right to consult a lawyer of your choice (or free legal aid if you cannot afford one).',
      'Right to file a Zero FIR at any police station regardless of where the crime occurred.',
      'Right to be produced before a Magistrate within 24 hours of arrest.',
    ],
    lawRef: 'Constitution Article 22 & BNSS 2023',
    helpline: '112 (Emergency)',
  },
  {
    id: 'rt-cyber',
    situation: 'If You Face Online Fraud, Scam, or Identity Theft',
    category: 'Cyber & Digital',
    keywords: ['scam', 'upi', 'fraud', 'cyber', 'hack', 'otp', 'phishing', 'fake profile'],
    rights: [
      'Right to report financial cyber fraud quickly to request a freeze on stolen funds.',
      'Right to file an online complaint without visiting a police station first.',
      'Right to protection against impersonation and unauthorized use of personal photos.',
      'Right to demand deletion or correction of personal data held by companies.',
    ],
    lawRef: 'IT Act 2000 & DPDP Act 2023',
    helpline: '1930 (Cybercrime Helpline)',
  },
  {
    id: 'rt-consumer',
    situation: 'If You Receive a Defective Product or Poor Service',
    category: 'Shopping & Consumer',
    keywords: ['refund', 'defective', 'product', 'amazon', 'flipkart', 'ecommerce', 'warranty', 'bill'],
    rights: [
      'Right to be protected against unsafe or defective goods and services.',
      'Right to clear information on price, return policy, and expiry date.',
      'Right to seek replacement, refund, or compensation even if a page says “no return”.',
      'Right to file a consumer complaint online from the city where you live.',
    ],
    lawRef: 'Consumer Protection Act, 2019',
    helpline: '1915 (National Consumer Helpline)',
  },
  {
    id: 'rt-traffic',
    situation: 'During a Traffic Check or Road Accident',
    category: 'Traffic & Roads',
    keywords: ['traffic', 'police', 'challan', 'licence', 'digilocker', 'accident', 'hospital'],
    rights: [
      'Right to show digital Driving Licence, RC, and Insurance via DigiLocker or mParivahan.',
      'Right to receive a proper printed or digital e-challan receipt for any fine.',
      'As a Good Samaritan, right to help accident victims without police harassment or hospital bills.',
      'Right not to disclose your personal details if you do not wish to be a witness.',
    ],
    lawRef: 'Motor Vehicles Act (Amended 2019) — Section 134A',
    helpline: '108 / 112 (Ambulance & Emergency)',
  },
  {
    id: 'rt-workplace',
    situation: 'At Work (Salary, Notice Period, or Harassment)',
    category: 'Workplace',
    keywords: ['salary', 'job', 'office', 'harassment', 'posh', 'boss', 'resign', 'notice'],
    rights: [
      'Right to receive earned wages and agreed full-and-final settlement after handover.',
      'Right to a safe workplace free from sexual harassment.',
      'Right to file a confidential complaint with the Internal Committee (IC) if 10+ staff work there.',
      'Right to approach the District Local Committee (LC) or SHe-Box if no IC exists.',
    ],
    lawRef: 'Code on Wages & PoSH Act, 2013',
  },
  {
    id: 'rt-family',
    situation: 'At Home or Facing Domestic Abuse',
    category: 'Family & Home',
    keywords: ['home', 'family', 'domestic', 'violence', 'husband', 'evict', 'residence', 'marriage'],
    rights: [
      'Right to live in the shared household even if the property is not in your name.',
      'Right to protection from physical, emotional, verbal, and economic abuse.',
      'Right to seek urgent Protection, Residence, and Monetary Relief orders from a Magistrate.',
      'Right to free legal aid and assistance from a District Protection Officer.',
    ],
    lawRef: 'Protection of Women from Domestic Violence Act, 2005',
    helpline: '181 (Women Helpline)',
  },
  {
    id: 'rt-gov',
    situation: 'Dealing With Delayed Government Services or Records',
    category: 'Government & Public',
    keywords: ['government', 'rti', 'passport', 'delay', 'road', 'exam', 'pension', 'records'],
    rights: [
      'Right to request official government records and status updates for a minimal fee (₹10).',
      'Right to receive a reply within 30 days (48 hours for life-or-liberty matters).',
      'Right to stay silent about why you are asking for the information.',
      'Right to file a First and Second Appeal if information is wrongly denied.',
    ],
    lawRef: 'Right to Information (RTI) Act, 2005',
  },
];

const CATEGORIES = [
  'All',
  ...Array.from(new Set(SITUATION_RIGHTS.map((r) => r.category))),
];

export const LegalRightsFinderView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SITUATION_RIGHTS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.situation.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.lawRef.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q)) ||
        item.rights.some((r) => r.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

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
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
            <Compass className="h-3.5 w-3.5 text-[#d4a853]" />
            <span>Legal Rights Finder</span>
          </div>
          <h1 className="font-display mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Know Your Basic Rights by Situation
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Describe what you are facing—like a traffic stop, UPI scam, refund refusal, or
            workplace issue—to instantly view your core Indian legal rights and helplines.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative z-10 mt-6 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Describe your situation (e.g., police arrest, UPI scam, refund, salary)…"
            className="w-full rounded-2xl border border-slate-700/80 bg-[#070B14]/80 py-3 pl-11 pr-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#d4a853] focus:ring-4 focus:ring-[#d4a853]/15"
          />
        </div>
      </section>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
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

      {/* Results Grid */}
      {results.length === 0 ? (
        <div className="safora-card flex flex-col items-center justify-center p-12 text-center">
          <ShieldCheck className="h-10 w-10 text-slate-300 dark:text-slate-600" />
          <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            No matching situations found
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Try searching for keywords like “police”, “UPI”, “refund”, “salary”, or “RTI”.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {results.map((item) => (
            <article key={item.id} className="safora-card flex flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-1 text-[11px] font-bold text-[#9a7024] dark:text-[#f5dda0]">
                    {item.category}
                  </span>
                  {item.helpline && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      <PhoneCall className="h-3 w-3" />
                      {item.helpline}
                    </span>
                  )}
                </div>

                <h2 className="mt-3.5 text-lg font-bold text-slate-900 dark:text-white">
                  {item.situation}
                </h2>

                <ul className="mt-4 space-y-2.5">
                  {item.rights.map((r) => (
                    <li
                      key={r}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-3.5 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <Scale className="h-3.5 w-3.5 text-[#d4a853]" />
                <span>{item.lawRef}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
