import React, { useMemo, useState } from 'react';
import { ExternalLink, PhoneCall, Search, ShieldCheck } from 'lucide-react';

interface LegalResource {
  id: string;
  name: string;
  category: 'Emergency' | 'Legal Aid' | 'Cyber & Consumer' | 'Women & Child' | 'Portals';
  contact: string;
  website?: string;
  description: string;
}

const OFFICIAL_DIRECTORY: LegalResource[] = [
  {
    id: 'dir-112',
    name: 'National Emergency Response (ERSS)',
    category: 'Emergency',
    contact: '112',
    website: 'https://112.gov.in',
    description: 'Single pan-India emergency helpline for Police, Fire, and Medical assistance (24×7).',
  },
  {
    id: 'dir-1930',
    name: 'National Cybercrime Reporting Portal & Helpline',
    category: 'Cyber & Consumer',
    contact: '1930',
    website: 'https://cybercrime.gov.in',
    description: 'Official Ministry of Home Affairs portal to report UPI scams, financial fraud, and cyber harassment.',
  },
  {
    id: 'dir-nalsa',
    name: 'NALSA — Free Legal Aid Helpline',
    category: 'Legal Aid',
    contact: '15100',
    website: 'https://nalsa.gov.in',
    description: 'National Legal Services Authority providing free legal representation to eligible citizens.',
  },
  {
    id: 'dir-telelaw',
    name: 'Tele-Law (Ministry of Law & Justice)',
    category: 'Legal Aid',
    contact: '14454',
    website: 'https://www.tele-law.in',
    description: 'Connects citizens with panel advocates for pre-litigation legal advice via CSCs and mobile app.',
  },
  {
    id: 'dir-consumer',
    name: 'National Consumer Helpline & e-Daakhil',
    category: 'Cyber & Consumer',
    contact: '1915',
    website: 'https://consumerhelpline.gov.in',
    description: 'Report defective products, e-commerce refund refusals, and unfair trade practices.',
  },
  {
    id: 'dir-women',
    name: 'National Women Helpline & NCW',
    category: 'Women & Child',
    contact: '181 / 7827170170',
    website: 'https://ncw.nic.in',
    description: '24×7 support for women facing domestic violence, harassment, or seeking urgent protection.',
  },
  {
    id: 'dir-child',
    name: 'Childline India Emergency Helpline',
    category: 'Women & Child',
    contact: '1098',
    website: 'https://www.childlineindia.org',
    description: 'Free 24-hour emergency outreach service for children in need of care and protection.',
  },
  {
    id: 'dir-rti',
    name: 'RTI Online Portal (Govt. of India)',
    category: 'Portals',
    contact: 'Online Portal',
    website: 'https://rtionline.gov.in',
    description: 'Official portal to file Right to Information requests and First Appeals to Central Ministries.',
  },
  {
    id: 'dir-ecourts',
    name: 'eCourts India Services',
    category: 'Portals',
    contact: 'Online Portal',
    website: 'https://services.ecourts.gov.in',
    description: 'Check CNR numbers, case status, cause lists, and court orders across District & High Courts.',
  },
];

const CATEGORIES = ['All', 'Emergency', 'Legal Aid', 'Cyber & Consumer', 'Women & Child', 'Portals'] as const;

export const LegalHelpDirectoryView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OFFICIAL_DIRECTORY.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.contact.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#d4a853]" />
          <span>Verified Indian Legal Help Directory</span>
        </div>
        <h1 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
          Official Helplines &amp; Legal Aid Portals
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Verified Indian government helplines, free legal aid services (NALSA &amp; Tele-Law),
          and official citizen portals.
        </p>

        <div className="relative mt-5 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search helplines or portals (e.g., 1930, NALSA, RTI, eCourts)…"
            className="w-full rounded-2xl border border-slate-700/80 bg-[#070B14]/80 py-3 pl-11 pr-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#d4a853]"
          />
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              category === cat
                ? 'bg-slate-900 text-white dark:bg-[#d4a853] dark:text-[#070b14]'
                : 'border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <article key={item.id} className="safora-card flex flex-col justify-between p-5">
            <div>
              <span className="rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                {item.category}
              </span>
              <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                {item.name}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                <PhoneCall className="h-4 w-4" />
                {item.contact}
              </span>
              {item.website && (
                <a
                  href={item.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9a7024] hover:underline dark:text-[#f5dda0]"
                >
                  Official Site
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
