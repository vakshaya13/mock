import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Landmark,
  Scale,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';

type RightsTab = 'fundamental' | 'everyday';

interface RightEntry {
  id: string;
  tab: RightsTab;
  code: string;
  title: string;
  simpleMeaning: string;
  realLifeExample: string;
  keyHighlights: string[];
}

const KNOW_YOUR_RIGHTS_DATA: RightEntry[] = [
  {
    id: 'fr-14',
    tab: 'fundamental',
    code: 'Article 14–15',
    title: 'Right to Equality',
    simpleMeaning:
      'Every person in India must be treated equally by the law. The government cannot discriminate based on religion, race, caste, sex, or place of birth.',
    realLifeExample:
      'Public places, government jobs, and courts must be open to all citizens under fair, equal rules.',
    keyHighlights: [
      'Equal protection of laws for every individual',
      'No unfair discrimination in public spaces or state opportunities',
    ],
  },
  {
    id: 'fr-19',
    tab: 'fundamental',
    code: 'Article 19',
    title: 'Right to Freedom',
    simpleMeaning:
      'Protects your freedom to speak and express opinions, gather peacefully, form associations, travel freely across India, and choose your profession.',
    realLifeExample:
      'You can express criticism of public policies peacefully online or in person within reasonable legal limits.',
    keyHighlights: [
      'Freedom of speech, expression, and peaceful assembly',
      'Freedom to move, reside, and work anywhere in India',
    ],
  },
  {
    id: 'fr-21',
    tab: 'fundamental',
    code: 'Article 21',
    title: 'Right to Life, Dignity & Privacy',
    simpleMeaning:
      'No one can take away your life or personal liberty except through a fair, lawful procedure. Courts also recognize privacy, clean air, and human dignity as part of this right.',
    realLifeExample:
      'Your personal data, private communications, and medical records are protected against arbitrary intrusion.',
    keyHighlights: [
      'Includes the fundamental right to privacy and a fair trial',
      'Protects dignity, health, livelihood, and personal liberty',
    ],
  },
  {
    id: 'fr-21a',
    tab: 'fundamental',
    code: 'Article 21A',
    title: 'Right to Education',
    simpleMeaning:
      'Guarantees free and compulsory elementary education for every child in India between the ages of 6 and 14.',
    realLifeExample:
      'Eligible families can apply for 25% reserved entry-level seats in local private unaided schools under the RTE Act.',
    keyHighlights: [
      'Free schooling from Class 1 to Class 8',
      'Bans capitation fees and corporal punishment',
    ],
  },
  {
    id: 'fr-22',
    tab: 'fundamental',
    code: 'Article 22',
    title: 'Protection Against Arbitrary Arrest',
    simpleMeaning:
      'If arrested, you have the right to know the reason, inform someone you trust, consult a lawyer, and be brought before a Magistrate within 24 hours.',
    realLifeExample:
      'No person can be secretly detained indefinitely without judicial oversight.',
    keyHighlights: [
      'Right to legal counsel (including free legal aid)',
      'Mandatory production before a Magistrate within 24 hours',
    ],
  },
  {
    id: 'fr-32',
    tab: 'fundamental',
    code: 'Article 32',
    title: 'Right to Constitutional Remedies',
    simpleMeaning:
      'Known as the “heart and soul” of the Constitution, this lets you move the Supreme Court directly if any of your Fundamental Rights are violated.',
    realLifeExample:
      'Filing a writ petition (like Habeas Corpus) to protect someone from unlawful detention.',
    keyHighlights: [
      'Direct access to the Supreme Court (Article 32) or High Court (Article 226)',
      'Courts can issue writs to stop unlawful government actions',
    ],
  },
  {
    id: 'ev-consumer',
    tab: 'everyday',
    code: 'CPA 2019',
    title: 'Right to Safe Products & Fair Refunds',
    simpleMeaning:
      'You have the right to receive safe, non-defective goods and honest pricing—online and offline. Sellers cannot hide behind unfair “no return” labels for damaged goods.',
    realLifeExample:
      'File a complaint online on e-Daakhil or call 1915 if an app refuses to replace a broken delivery.',
    keyHighlights: [
      'Right to be heard and seek compensation',
      'File complaints from the city where you live',
    ],
  },
  {
    id: 'ev-fir',
    tab: 'everyday',
    code: 'BNSS 2023',
    title: 'Right to File a Zero FIR',
    simpleMeaning:
      'You can report a serious crime at any police station in India—even if it happened in another city or state. They must register it and transfer it to the right station.',
    realLifeExample:
      'Reporting a lost/stolen bag while travelling at the nearest police station without waiting to go home.',
    keyHighlights: [
      'Available at any police station nationwide',
      'Also supported via electronic e-FIR filing',
    ],
  },
  {
    id: 'ev-rti',
    tab: 'everyday',
    code: 'RTI 2005',
    title: 'Right to Ask Government Questions',
    simpleMeaning:
      'Any citizen can request official information and records from government offices for a small fee (typically ₹10), and they must reply within 30 days.',
    realLifeExample:
      'Checking the status of a delayed passport or how much budget was spent repairing your local road.',
    keyHighlights: [
      'No need to explain why you want the information',
      '48-hour urgent reply rule for life or liberty matters',
    ],
  },
  {
    id: 'ev-digital',
    tab: 'everyday',
    code: 'MVA & IT Act',
    title: 'Right to Use Digital Documents',
    simpleMeaning:
      'Official digital copies of your Driving Licence, RC, and Insurance stored in DigiLocker or mParivahan are legally equal to physical originals.',
    realLifeExample:
      'Showing your valid licence inside DigiLocker during a routine traffic check.',
    keyHighlights: [
      'Accepted by traffic authorities across India',
      'Good Samaritans helping accident victims are protected under Section 134A',
    ],
  },
  {
    id: 'ev-privacy',
    tab: 'everyday',
    code: 'DPDP 2023',
    title: 'Right to Control Your Personal Data',
    simpleMeaning:
      'Apps and companies must get clear consent before collecting your personal data, keep it secure, and allow you to withdraw consent or request deletion.',
    realLifeExample:
      'Asking a service to delete your personal details after you close your account.',
    keyHighlights: [
      'Clear, specific consent notices in plain language',
      'Right to correction and erasure of personal data',
    ],
  },
  {
    id: 'ev-work',
    tab: 'everyday',
    code: 'PoSH & Wages',
    title: 'Right to Safe & Fair Workplaces',
    simpleMeaning:
      'You have the right to receive earned wages on time and work in an environment free from sexual harassment, backed by a confidential Internal Committee.',
    realLifeExample:
      'Companies with 10+ employees must maintain an Internal Committee (IC) to address harassment complaints.',
    keyHighlights: [
      'Earned salary cannot be arbitrarily withheld after handover',
      'Strict confidentiality during PoSH inquiries',
    ],
  },
];

export const KnowYourRightsView: React.FC = () => {
  const [tab, setTab] = useState<RightsTab>('fundamental');
  const [search, setSearch] = useState('');

  const visibleRights = useMemo(() => {
    const q = search.trim().toLowerCase();
    return KNOW_YOUR_RIGHTS_DATA.filter((item) => {
      if (item.tab !== tab) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.simpleMeaning.toLowerCase().includes(q) ||
        item.realLifeExample.toLowerCase().includes(q)
      );
    });
  }, [tab, search]);

  return (
    <div className="space-y-6 pb-10">
      {/* Banner */}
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
            <Scale className="h-3.5 w-3.5 text-[#d4a853]" />
            <span>Know Your Rights</span>
          </div>
          <h1 className="font-display mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Fundamental &amp; Everyday Rights Made Simple
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Clear, jargon-free explanations of your constitutional freedoms and the
            everyday legal protections you can use in daily life across India.
          </p>
        </div>

        {/* Search */}
        <div className="relative z-10 mt-6 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search rights (e.g., Article 21, privacy, Zero FIR, refund, RTI)…"
            className="w-full rounded-2xl border border-slate-700/80 bg-[#070B14]/80 py-3 pl-11 pr-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#d4a853] focus:ring-4 focus:ring-[#d4a853]/15"
          />
        </div>
      </section>

      {/* Tab Toggle */}
      <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => setTab('fundamental')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
            tab === 'fundamental'
              ? 'bg-slate-900 text-white dark:bg-[#d4a853] dark:text-[#070b14]'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          }`}
        >
          <Landmark className="h-4 w-4" />
          Fundamental Rights
        </button>
        <button
          type="button"
          onClick={() => setTab('everyday')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
            tab === 'everyday'
              ? 'bg-slate-900 text-white dark:bg-[#d4a853] dark:text-[#070b14]'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          }`}
        >
          <Users className="h-4 w-4" />
          Everyday Legal Rights
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleRights.map((entry) => (
          <article
            key={entry.id}
            className="safora-card flex flex-col justify-between p-6 transition hover:border-[#d4a853]/45"
          >
            <div>
              <span className="inline-flex items-center rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-1 text-[11px] font-bold text-[#9a7024] dark:text-[#f5dda0]">
                {entry.code}
              </span>
              <h2 className="font-display mt-3 text-xl font-semibold text-slate-900 dark:text-white">
                {entry.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {entry.simpleMeaning}
              </p>

              <ul className="mt-4 space-y-2">
                {entry.keyHighlights.map((point) => (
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

            <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                <Sparkles className="h-3.5 w-3.5" />
                In Real Life
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {entry.realLifeExample}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
