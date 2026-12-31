import React, { useState } from 'react';
import {
  CheckCircle2,
  EyeOff,
  Lock,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

interface CyberTopic {
  id: string;
  title: string;
  tag: string;
  icon: React.FC<{ className?: string }>;
  summary: string;
  tips: string[];
  lawRef: string;
}

const CYBER_TOPICS: CyberTopic[] = [
  {
    id: 'fraud',
    title: 'Online Fraud & UPI Scams',
    tag: 'High Priority',
    icon: ShieldAlert,
    summary:
      'Protect yourself from fake KYC calls, QR code “receive money” traps, phishing links, and loan-app extortion.',
    tips: [
      'Remember: you NEVER need to enter your UPI PIN or scan a QR code to receive money.',
      'Never share OTPs, CVV, or screen-sharing codes (AnyDesk/TeamViewer) with callers.',
      'If money is stolen, call **1930** immediately and report at cybercrime.gov.in.',
    ],
    lawRef: 'IT Act, 2000 (Sections 66C & 66D) · RBI Zero-Liability Guidelines',
  },
  {
    id: 'harassment',
    title: 'Digital Harassment & Impersonation',
    tag: 'Protection',
    icon: Smartphone,
    summary:
      'What to do if you face cyberbullying, fake social media profiles, online stalking, or non-consensual image sharing.',
    tips: [
      'Take clear screenshots including profile URLs, usernames, dates, and messages before blocking.',
      'Report the account directly on the platform and submit evidence on cybercrime.gov.in.',
      'Non-consensual sharing of private images is a serious crime under Section 66E of the IT Act.',
    ],
    lawRef: 'IT Act, 2000 (Section 66E) & BNS 2023',
  },
  {
    id: 'privacy',
    title: 'Privacy & Personal Data Safety',
    tag: 'DPDP 2023',
    icon: EyeOff,
    summary:
      'Take control of what personal data apps, websites, and companies collect, store, and share about you.',
    tips: [
      'Review app permissions regularly—disable camera, mic, or contacts when not needed.',
      'Under the DPDP Act 2023, you can withdraw consent and ask companies to erase your data.',
      'Avoid uploading Aadhaar, PAN, or bank passbook photos to unknown or unverified websites.',
    ],
    lawRef: 'Digital Personal Data Protection (DPDP) Act, 2023',
  },
  {
    id: 'awareness',
    title: 'Everyday Cyber Hygiene',
    tag: 'Best Practices',
    icon: Lock,
    summary:
      'Simple habits that block 90%+ of common account takeovers and identity theft attempts.',
    tips: [
      'Enable Two-Factor Authentication (2FA) on email, banking, and social media accounts.',
      'Use unique, strong passwords (12+ characters) for every critical account.',
      'Verify urgent money requests from friends by calling them directly on their known number.',
    ],
    lawRef: 'CERT-In & National Cyber Security Awareness',
  },
];

const CHECKLIST_ITEMS = [
  'I have Two-Factor Authentication (2FA) enabled on my email and banking apps.',
  'I never enter my UPI PIN or scan a QR code to receive money.',
  'I keep my Driving Licence and RC in official apps like DigiLocker.',
  'I know to call 1930 immediately if an online financial scam occurs.',
  'I review and limit unnecessary app permissions on my phone.',
  'I avoid clicking unknown SMS/WhatsApp links about KYC, electricity, or prizes.',
];

const CHECKLIST_KEY = 'casevia-cyber-checklist';

function loadChecked(): number[] {
  try {
    const raw = localStorage.getItem(CHECKLIST_KEY);
    return raw ? (JSON.parse(raw) as number[]) : [];
  } catch {
    return [];
  }
}

export const CyberSafetyZoneView: React.FC = () => {
  const [checked, setChecked] = useState<number[]>(loadChecked);

  const toggleItem = (idx: number) => {
    setChecked((prev) => {
      const next = prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx];
      try {
        localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const scorePct = Math.round((checked.length / CHECKLIST_ITEMS.length) * 100);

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
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#d4a853]" />
              <span>Cyber Safety Zone</span>
            </div>
            <h1 className="font-display mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Stay Safe From Fraud, Harassment &amp; Data Threats
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Practical, plain-language guidance on online scams, digital harassment,
              privacy rights, and everyday cyber awareness in India.
            </p>
          </div>

          <div className="flex flex-col gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3.5 text-emerald-200">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <PhoneCall className="h-4 w-4" />
              Cybercrime Helpline
            </div>
            <p className="text-2xl font-bold text-white">1930</p>
            <p className="text-[11px] text-emerald-200/90">cybercrime.gov.in · 24×7</p>
          </div>
        </div>
      </section>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {CYBER_TOPICS.map((topic) => {
          const Icon = topic.icon;
          return (
            <article key={topic.id} className="safora-card flex flex-col justify-between p-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d4a853]/30 bg-[#d4a853]/10 text-[#9a7024] dark:text-[#f5dda0]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {topic.tag}
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                  {topic.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {topic.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {topic.tips.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{tip.replace(/\*\*/g, '')}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3 text-xs font-semibold text-[#9a7024] dark:border-slate-800 dark:text-[#f5dda0]">
                {topic.lawRef}
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Cyber Hygiene Checklist */}
      <section className="safora-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Your Cyber Hygiene Checklist
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Check off the habits you already follow to measure your safety readiness.
            </p>
          </div>
          <span className="rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3.5 py-1 text-xs font-bold text-[#9a7024] dark:text-[#f5dda0]">
            Safety Score: {scorePct}%
          </span>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#b8862d] via-[#d4a853] to-[#f5dda0] transition-all duration-300"
            style={{ width: `${scorePct}%` }}
          />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {CHECKLIST_ITEMS.map((item, idx) => {
            const done = checked.includes(idx);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem(idx)}
                className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left text-sm transition ${
                  done
                    ? 'border-emerald-300 bg-emerald-50/60 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200'
                    : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-[#d4a853]/50 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300'
                }`}
              >
                <CheckCircle2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    done ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'
                  }`}
                />
                <span>{item}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
