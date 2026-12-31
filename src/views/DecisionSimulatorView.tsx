import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

type RiskLevel = 'Low' | 'Moderate' | 'High';

interface SimulatedChoice {
  id: string;
  label: string;
  risk: RiskLevel;
  outcome: string;
  penaltyImpact: string;
  rightsImpact: string;
  governingLaw: string;
  recommendation: string;
}

interface SimulatorCase {
  id: string;
  category: string;
  title: string;
  context: string;
  choices: SimulatedChoice[];
}

const SIMULATOR_CASES: SimulatorCase[] = [
  {
    id: 'sim-rent',
    category: 'Property & Contracts',
    title: 'Moving Into a Flat Without a Written Agreement',
    context:
      'You find a great apartment in Bengaluru and the landlord asks for a ₹1,00,000 security deposit upfront, saying “we don’t need a written rental agreement—let’s keep it verbal.”',
    choices: [
      {
        id: 'c1',
        label: 'Pay cash and proceed with a verbal agreement',
        risk: 'High',
        outcome:
          'You have no signed proof of the deposit amount, lock-in period, or notice rules. Recovering your deposit during a dispute becomes very difficult.',
        penaltyImpact: 'High risk of losing part or all of your ₹1,00,000 deposit.',
        rightsImpact: 'Weakened evidentiary standing under contract and tenancy law.',
        governingLaw: 'Indian Contract Act, 1872 & State Rent Control / Tenancy Laws',
        recommendation:
          'Always insist on a signed rental agreement and pay deposits via bank transfer or UPI.',
      },
      {
        id: 'c2',
        label: 'Sign a basic 11-month agreement and pay via bank transfer',
        risk: 'Low',
        outcome:
          'Both parties have clear written terms covering rent, deposit refund timelines, maintenance, and notice periods—backed by digital payment proof.',
        penaltyImpact: 'Minimal financial risk; legally enforceable refund claim.',
        rightsImpact: 'Strong protection of tenant occupancy and deposit rights.',
        governingLaw: 'Indian Contract Act, 1872 & Registration Act, 1908',
        recommendation:
          'Best practice! Keep a signed copy and photograph the flat condition on move-in day.',
      },
      {
        id: 'c3',
        label: 'Agree to rely only on informal WhatsApp chats',
        risk: 'Moderate',
        outcome:
          'WhatsApp messages can serve as supporting electronic evidence, but missing clauses (like repair liability or lock-in fees) still create grey areas.',
        penaltyImpact: 'Moderate dispute costs if terms are vague.',
        rightsImpact: 'Partial protection—requires formal certification in court.',
        governingLaw: 'Bharatiya Sakshya Adhiniyam (BSA), 2023 — Electronic Records',
        recommendation:
          'Convert agreed chat points into a signed 11-month agreement before transferring money.',
      },
    ],
  },
  {
    id: 'sim-traffic',
    category: 'Traffic & Road Safety',
    title: 'Minor Collision With No Serious Injuries',
    context:
      'While reversing out of a parking spot, your car lightly scratches another parked vehicle. Nobody is hurt, and the owner has not arrived yet.',
    choices: [
      {
        id: 't1',
        label: 'Drive away quickly without leaving details',
        risk: 'High',
        outcome:
          'CCTV footage or witnesses can identify your vehicle, turning a minor civil insurance claim into a hit-and-run police complaint.',
        penaltyImpact: 'Potential criminal fines, licence suspension, and higher legal costs.',
        rightsImpact: 'Severely weakens your defence and insurance coverage eligibility.',
        governingLaw: 'Motor Vehicles Act (Amended 2019) & BNS 2023',
        recommendation: 'Never flee an accident scene—even for minor property damage.',
      },
      {
        id: 't2',
        label: 'Leave your contact note, take photos, and inform your insurer',
        risk: 'Low',
        outcome:
          'Demonstrates good faith, preserves accurate evidence of the minor scratch, and lets third-party motor insurance handle repairs smoothly.',
        penaltyImpact: 'Covered largely by mandatory third-party insurance.',
        rightsImpact: 'Full legal protection and clean compliance record.',
        governingLaw: 'Motor Vehicles Act, 1988 — Third-Party Insurance Rules',
        recommendation:
          'Recommended choice. Photograph both vehicles and the exact area of contact.',
      },
      {
        id: 't3',
        label: 'Settle with an unrecorded cash payout on the spot',
        risk: 'Moderate',
        outcome:
          'Without a written settlement receipt, the other owner could still claim additional money or file a complaint later.',
        penaltyImpact: 'Risk of paying twice for the same minor damage.',
        rightsImpact: 'No verifiable proof that the matter was mutually resolved.',
        governingLaw: 'Indian Contract Act, 1872 (Mutual Settlement Proof)',
        recommendation:
          'If settling privately, document it via UPI with a clear note and signed receipt.',
      },
    ],
  },
  {
    id: 'sim-cyber',
    category: 'Digital & Cyber Safety',
    title: 'Suspicious Link Asking for Bank Verification',
    context:
      'You receive an SMS stating “Your electricity will be disconnected tonight. Pay ₹12 verification fee via this link.”',
    choices: [
      {
        id: 'cy1',
        label: 'Click the link and enter your debit card & OTP',
        risk: 'High',
        outcome:
          'Scammers capture your credentials and drain your bank balance instantly. Recovery requires urgent action via 1930.',
        penaltyImpact: 'Immediate risk of major unauthorized financial loss.',
        rightsImpact: 'Delayed reporting can reduce bank zero-liability protection.',
        governingLaw: 'IT Act, 2000 (Sections 66C & 66D) & RBI Guidelines',
        recommendation:
          'If already clicked, call 1930 immediately and block your card/UPI.',
      },
      {
        id: 'cy2',
        label: 'Ignore the link, verify directly on the official utility app, and report the SMS',
        risk: 'Low',
        outcome:
          'Zero financial exposure, and reporting the phishing number helps authorities block fraudsters from targeting others.',
        penaltyImpact: '₹0 loss; full account security preserved.',
        rightsImpact: 'Proactive consumer & cyber safety compliance.',
        governingLaw: 'IT Act, 2000 & Chakshu / Sanchar Saathi Reporting',
        recommendation:
          'Best choice! Official utility providers never demand urgent OTPs via unknown links.',
      },
      {
        id: 'cy3',
        label: 'Forward the message to family groups to ask if it’s real',
        risk: 'Moderate',
        outcome:
          'Someone else in the group may accidentally tap the phishing link before realizing it is a scam.',
        penaltyImpact: 'Potential collateral loss for friends or family.',
        rightsImpact: 'Unintended spread of a malicious link.',
        governingLaw: 'Cyber Safety Best Practices (No criminal intent, but risky)',
        recommendation:
          'Send a screenshot with a clear “SCAM WARNING” instead of forwarding the clickable link.',
      },
    ],
  },
];

export const DecisionSimulatorView: React.FC = () => {
  const [caseId, setCaseId] = useState<string>(SIMULATOR_CASES[0].id);
  const [choiceId, setChoiceId] = useState<string | null>(null);

  const activeCase =
    SIMULATOR_CASES.find((c) => c.id === caseId) ?? SIMULATOR_CASES[0];
  const selectedChoice = activeCase.choices.find((ch) => ch.id === choiceId);

  const riskStyles: Record<RiskLevel, { badge: string; border: string; icon: React.FC<{ className?: string }> }> = {
    Low: {
      badge:
        'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
      border: 'border-emerald-400/70 bg-emerald-50/50 dark:bg-emerald-500/5',
      icon: ShieldCheck,
    },
    Moderate: {
      badge:
        'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
      border: 'border-amber-400/70 bg-amber-50/50 dark:bg-amber-500/5',
      icon: AlertTriangle,
    },
    High: {
      badge:
        'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
      border: 'border-rose-400/70 bg-rose-50/50 dark:bg-rose-500/5',
      icon: ShieldAlert,
    },
  };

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
            <GitBranch className="h-3.5 w-3.5 text-[#d4a853]" />
            <span>Smart Decision Simulator</span>
          </div>
          <h1 className="font-display mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Explore Legal Consequences Before You Act
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Select a real-world situation and click any choice to simulate its risk level,
            financial exposure, impact on your legal rights, and the safer recommended path.
          </p>
        </div>
      </section>

      {/* Case Selector */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {SIMULATOR_CASES.map((item) => {
          const active = item.id === activeCase.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCaseId(item.id);
                setChoiceId(null);
              }}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-[#d4a853] bg-[#d4a853]/10 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-[#d4a853]/40 dark:border-slate-800 dark:bg-slate-900/80'
              }`}
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                {item.category}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                {item.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Situation + Choices + Consequences */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="safora-card p-6 lg:col-span-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
            Situation
          </p>
          <h2 className="font-display mt-1 text-xl font-semibold text-slate-900 dark:text-white">
            {activeCase.title}
          </h2>
          <p className="mt-3 rounded-2xl border border-slate-200/80 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200">
            {activeCase.context}
          </p>

          <p className="mt-6 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Simulate a Choice
          </p>
          <div className="mt-3 space-y-3">
            {activeCase.choices.map((ch) => {
              const isSelected = ch.id === choiceId;
              const meta = riskStyles[ch.risk];
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setChoiceId(ch.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left text-sm transition ${
                    isSelected
                      ? meta.border
                      : 'border-slate-200 bg-white hover:border-[#d4a853]/50 dark:border-slate-700 dark:bg-slate-900/60'
                  }`}
                >
                  <span className="font-medium text-slate-800 dark:text-slate-100">
                    {ch.label}
                  </span>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${meta.badge}`}
                  >
                    {ch.risk} Risk
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Simulated Consequence Panel */}
        <section className="safora-card flex flex-col justify-between p-6 lg:col-span-6">
          {!selectedChoice ? (
            <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d4a853]/30 bg-[#d4a853]/10 text-[#d4a853]">
                <GitBranch className="h-7 w-7" />
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-800 dark:text-white">
                Select a choice on the left to simulate its outcome
              </p>
              <p className="mt-1 max-w-xs text-xs text-slate-500 dark:text-slate-400">
                Compare low, moderate, and high-risk legal consequences instantly.
              </p>
            </div>
          ) : (
            (() => {
              const meta = riskStyles[selectedChoice.risk];
              const RiskIcon = meta.icon;
              return (
                <div className="space-y-4">
                  <div className={`rounded-2xl border p-4 ${meta.border}`}>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white">
                      <RiskIcon className="h-4 w-4" />
                      Simulated Outcome · {selectedChoice.risk} Risk
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {selectedChoice.outcome}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Financial / Penalty Impact
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                        {selectedChoice.penaltyImpact}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Impact on Your Rights
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                        {selectedChoice.rightsImpact}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#d4a853]/25 bg-[#d4a853]/10 p-4">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                      <Scale className="h-3.5 w-3.5" />
                      Governing Law
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                      {selectedChoice.governingLaw}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4 dark:border-emerald-500/25 dark:bg-emerald-500/5">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Recommended Action
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                      {selectedChoice.recommendation}
                    </p>
                  </div>
                </div>
              );
            })()
          )}
        </section>
      </div>
    </div>
  );
};
