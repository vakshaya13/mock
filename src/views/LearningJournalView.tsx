import React, { useState } from 'react';
import { BookMarked, Plus, Trash2 } from 'lucide-react';

interface JournalEntry {
  id: string;
  title: string;
  category: string;
  note: string;
  createdAt: string;
}

const JOURNAL_KEY = 'casevia-learning-journal';

function loadEntries(): JournalEntry[] {
  try {
    const raw = localStorage.getItem(JOURNAL_KEY);
    if (raw) return JSON.parse(raw) as JournalEntry[];
  } catch {
    // ignore
  }
  return [
    {
      id: 'j-welcome',
      title: 'Zero FIR Key Takeaway',
      category: 'Criminal Justice',
      note: 'Remember: a cognizable offence can be reported at any police station in India under BNSS 2023.',
      createdAt: new Date().toISOString().slice(0, 10),
    },
  ];
}

export const LearningJournalView: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntry[]>(loadEntries);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Everyday Rights');
  const [note, setNote] = useState('');

  const persist = (next: JournalEntry[]) => {
    setEntries(next);
    try {
      localStorage.setItem(JOURNAL_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !note.trim()) return;
    const entry: JournalEntry = {
      id: `j-${Date.now()}`,
      title: title.trim(),
      category,
      note: note.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    persist([entry, ...entries]);
    setTitle('');
    setNote('');
  };

  const handleDelete = (id: string) => {
    persist(entries.filter((item) => item.id !== id));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
          <BookMarked className="h-3.5 w-3.5 text-[#d4a853]" />
          <span>Personal Learning Journal</span>
        </div>
        <h1 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
          Save Your Notes, Scenarios &amp; Legal Decisions
        </h1>
      </section>

      <form onSubmit={handleAdd} className="safora-card space-y-4 p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title (e.g., Consumer refund steps)"
            className="safora-input sm:col-span-2"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="safora-input"
          >
            <option>Everyday Rights</option>
            <option>Criminal Justice</option>
            <option>Cyber Safety</option>
            <option>Consumer Rights</option>
            <option>Workplace</option>
            <option>Family Law</option>
          </select>
        </div>
        <textarea
          rows={3}
          required
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Write what you learned, a scenario decision, or key legal sections to remember…"
          className="safora-input resize-none"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c8963e] via-[#d4a853] to-[#e8c675] px-5 py-2.5 text-sm font-semibold text-[#070b14]"
          >
            <Plus className="h-4 w-4" />
            Save Note
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {entries.map((entry) => (
          <article key={entry.id} className="safora-card flex items-start justify-between gap-4 p-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                  {entry.category}
                </span>
                <span className="text-[11px] text-slate-400">{entry.createdAt}</span>
              </div>
              <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                {entry.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {entry.note}
              </p>
            </div>
            <button
              type="button"
              aria-label="Delete note"
              onClick={() => handleDelete(entry.id)}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/10"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};
