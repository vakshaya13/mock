import React, { useState } from 'react';
import { CheckCircle2, Flame, Sparkles, Trophy, XCircle } from 'lucide-react';

interface DailyQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const DAILY_QUESTIONS: DailyQuestion[] = [
  {
    id: 'dq-1',
    question: 'What is the maximum standard response time for a government office to reply to an RTI request?',
    options: ['7 days', '30 days', '90 days', '180 days'],
    correctIndex: 1,
    explanation: 'Under Section 7 of the RTI Act 2005, public authorities must generally reply within 30 days (and 48 hours for life-or-liberty matters).',
  },
  {
    id: 'dq-2',
    question: 'Which national helpline should you call immediately after an online UPI/bank scam in India?',
    options: ['100', '1930', '1915', '181'],
    correctIndex: 1,
    explanation: '1930 is the 24×7 National Cybercrime Helpline for reporting financial cyber fraud during the golden hour.',
  },
  {
    id: 'dq-3',
    question: 'Which Article of the Indian Constitution is recognized as protecting the fundamental Right to Privacy?',
    options: ['Article 14', 'Article 19', 'Article 21', 'Article 32'],
    correctIndex: 2,
    explanation: 'In the 2017 Puttaswamy judgment, the Supreme Court affirmed privacy as a fundamental right under Article 21.',
  },
];

export const DailyLegalChallengeView: React.FC = () => {
  const [selected, setSelected] = useState<Record<string, number>>({});

  const correctCount = DAILY_QUESTIONS.filter(
    (q) => selected[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
              <Sparkles className="h-3.5 w-3.5 text-[#d4a853]" />
              <span>Daily Legal Challenge</span>
            </div>
            <h1 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
              Today’s 3-Question Legal Sprint
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-2 text-center">
              <p className="flex items-center justify-center gap-1 text-lg font-bold text-amber-300">
                <Flame className="h-4 w-4" />
                12d
              </p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Streak</p>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-2 text-center">
              <p className="flex items-center justify-center gap-1 text-lg font-bold text-[#f5dda0]">
                <Trophy className="h-4 w-4" />
                {correctCount * 50} XP
              </p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Today</p>
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-5">
        {DAILY_QUESTIONS.map((q, qIdx) => {
          const picked = selected[q.id];
          const answered = picked !== undefined;
          return (
            <section key={q.id} className="safora-card p-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                Question {qIdx + 1} · +50 XP
              </p>
              <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                {q.question}
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isCorrect = oIdx === q.correctIndex;
                  let style =
                    'border-slate-200 bg-white hover:border-[#d4a853] dark:border-slate-700 dark:bg-slate-900';
                  if (answered && isCorrect) {
                    style =
                      'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200';
                  } else if (answered && isPicked && !isCorrect) {
                    style =
                      'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-500/15 dark:text-rose-200';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => setSelected((prev) => ({ ...prev, [q.id]: oIdx }))}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${style}`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      )}
                      {answered && isPicked && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <p className="mt-4 rounded-xl border border-[#d4a853]/25 bg-[#d4a853]/10 px-4 py-3 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                  <strong>Explanation:</strong> {q.explanation}
                </p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
