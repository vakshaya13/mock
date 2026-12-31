import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  RotateCcw,
  Scale,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { INDIAN_LAWS } from '../data/indianLaws';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  lawTag?: string;
}

const STARTER_PROMPTS = [
  'What is a Zero FIR in simple words?',
  'Explain Fundamental Rights (Article 21)',
  'What should I do after a UPI scam?',
  'How do I file an RTI application?',
  'What are my rights under Consumer Protection Act?',
  'Is DigiLocker valid for traffic police?',
];

function buildReply(question: string): { content: string; lawTag?: string } {
  const q = question.toLowerCase();

  // Direct targeted explanations for popular beginner questions
  if (q.includes('zero fir') || q.includes('e-fir') || q.includes('fir')) {
    return {
      lawTag: 'BNSS 2023',
      content:
        'A **Zero FIR** lets you report a serious crime at **any police station in India**, even if the incident happened in another city or state. The station records your complaint with serial number “0” and transfers it to the right jurisdiction.\n\n**Why it helps:** You don’t waste critical time travelling just to register your report.',
    };
  }
  if (q.includes('upi') || q.includes('scam') || q.includes('cyber') || q.includes('phish') || q.includes('1930')) {
    return {
      lawTag: 'IT Act 2000',
      content:
        'If money is stolen via UPI or online fraud, act within the **golden hour**:\n1. Call the **National Cybercrime Helpline: 1930** immediately.\n2. File a complaint at **cybercrime.gov.in**.\n3. Alert your bank to block the account/UPI and save screenshots + transaction ID (UTR).',
    };
  }
  if (q.includes('rti') || q.includes('information')) {
    return {
      lawTag: 'RTI Act 2005',
      content:
        'The **Right to Information (RTI) Act** lets any Indian citizen ask government offices for official records—like road budgets, passport status, or exam copies.\n\n• Fee: usually **₹10**\n• Reply time: **30 days** (48 hours for life-or-liberty matters)\n• You **do not** have to explain why you need the info.',
    };
  }
  if (q.includes('article 21') || q.includes('fundamental') || q.includes('constitution')) {
    return {
      lawTag: 'Constitution of India',
      content:
        '**Fundamental Rights** are basic protections guaranteed to every citizen:\n• **Article 14:** Equality before law\n• **Article 19:** Freedom of speech, movement & profession\n• **Article 21:** Right to life, dignity & personal liberty (including privacy)\n• **Article 32:** Right to move the Supreme Court if these rights are violated.',
    };
  }
  if (q.includes('digilocker') || q.includes('traffic') || q.includes('licence') || q.includes('samaritan')) {
    return {
      lawTag: 'Motor Vehicles Act 2019',
      content:
        'Yes! Driving Licences, RC, and Insurance shown inside the official **DigiLocker** or **mParivahan** apps are legally valid across India.\n\nAlso, under **Section 134A**, **Good Samaritans** who help road accident victims are protected from legal harassment and forced hospital bills.',
    };
  }
  if (q.includes('posh') || q.includes('harassment') || q.includes('workplace')) {
    return {
      lawTag: 'PoSH Act 2013',
      content:
        'Every workplace in India with **10 or more employees** must have an **Internal Committee (IC)** to handle sexual harassment complaints confidentially.\n\nIf a company doesn’t have one, you can approach the **District Local Committee (LC)** or submit a complaint through the **SHe-Box** portal.',
    };
  }
  if (q.includes('domestic') || q.includes('shared household') || q.includes('family')) {
    return {
      lawTag: 'PWDVA 2005',
      content:
        'Under the **Domestic Violence Act, 2005**, a woman has the **right to reside in the shared household**—even if the house is not in her name. The law covers physical, emotional, verbal, and economic abuse, and allows courts to issue fast Protection & Residence Orders.',
    };
  }

  // Fallback: match against our Indian Legal Knowledge Library
  const match = INDIAN_LAWS.find(
    (law) =>
      q.includes(law.shortCode.toLowerCase()) ||
      q.includes(law.title.toLowerCase()) ||
      law.title
        .toLowerCase()
        .split(' ')
        .some((w) => w.length > 4 && q.includes(w))
  );

  if (match) {
    return {
      lawTag: match.shortCode,
      content: `**${match.title} (${match.year})**\n${match.summary}\n\n**Why it matters:** ${match.whyItMatters}\n\n**Example:** ${match.everydayExample}`,
    };
  }

  return {
    content:
      'I can explain Indian legal concepts in plain, beginner-friendly language! Try asking about **Zero FIR**, **Article 21**, **RTI**, **Consumer Rights (e-Daakhil)**, **UPI cyber fraud (1930)**, **DigiLocker**, **DPDP data privacy**, **Contracts**, **Domestic Violence Act**, or **PoSH Act**.',
  };
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  lawTag: 'Casevia AI Tutor',
  content:
    'Hi! I’m your **Casevia AI Legal Learning Assistant**. Ask me any question about Indian laws in everyday words, and I’ll break it down clearly with practical examples.',
};

export const LegalAssistantView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const sendMessage = (rawText: string) => {
    const text = rawText.trim();
    if (!text || thinking) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setThinking(true);

    window.setTimeout(() => {
      const reply = buildReply(text);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: reply.content,
          lawTag: reply.lawTag,
        },
      ]);
      setThinking(false);
    }, 420);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const renderText = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-semibold text-slate-900 dark:text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-4xl flex-col gap-4 pb-2">
      {/* Header */}
      <section className="relative flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-5 text-white shadow-soft sm:px-7">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d4a853]/40 bg-[#d4a853]/15 text-[#f5dda0]">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f5dda0]">
              <Sparkles className="h-3 w-3 text-[#d4a853]" />
              AI Legal Tutor
            </div>
            <h1 className="font-display text-xl font-semibold text-white sm:text-2xl">
              Legal Learning Assistant
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMessages([WELCOME_MESSAGE])}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-[#d4a853]/50 hover:text-[#f5dda0]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New chat
        </button>
      </section>

      {/* Chat Container */}
      <section className="safora-card flex min-h-0 flex-1 flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                    isUser
                      ? 'bg-slate-900 text-white dark:bg-[#d4a853] dark:text-[#070b14]'
                      : 'border border-[#d4a853]/30 bg-[#d4a853]/10 text-[#9a7024] dark:text-[#f5dda0]'
                  }`}
                >
                  {isUser ? <User className="h-4 w-4" /> : <Scale className="h-4 w-4" />}
                </div>

                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser
                      ? 'bg-slate-900 text-white dark:bg-[#d4a853] dark:text-[#070b14]'
                      : 'border border-slate-200/80 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200'
                  }`}
                >
                  {msg.lawTag && !isUser && (
                    <span className="mb-1.5 inline-block rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
                      {msg.lawTag}
                    </span>
                  )}
                  <div className="whitespace-pre-line">{renderText(msg.content)}</div>
                </div>
              </div>
            );
          })}

          {thinking && (
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#d4a853]/30 bg-[#d4a853]/10 text-[#d4a853]">
                <Scale className="h-4 w-4" />
              </div>
              <span>Simplifying legal concept…</span>
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Starter Prompts */}
        <div className="flex flex-wrap gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3 dark:border-slate-800 dark:bg-slate-950/40">
          {STARTER_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendMessage(prompt)}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-600 transition hover:border-[#d4a853] hover:text-[#9a7024] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-[#f5dda0]"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2.5 border-t border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/90"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a legal question in plain English (e.g., What is Zero FIR?)…"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#d4a853] focus:ring-4 focus:ring-[#d4a853]/15 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          <button
            type="submit"
            disabled={!input.trim() || thinking}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#c8963e] via-[#d4a853] to-[#e8c675] text-[#070b14] shadow-sm transition hover:brightness-105 disabled:opacity-40"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </section>

      <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">
        For educational awareness only — not formal legal advice.
      </p>
    </div>
  );
};
