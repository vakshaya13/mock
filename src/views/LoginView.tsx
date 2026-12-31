import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  User,
  UserPlus,
} from 'lucide-react';
import { CaseviaLogo } from '../components/ui/CaseviaLogo';
import {
  AuthSession,
  DEMO_EMAIL,
  DEMO_PASS,
  DEMO_USER_EMAIL,
  DEMO_USER_PASS,
  UserRole,
  authenticateUser,
  evaluatePasswordStrength,
  getRemainingLockoutSeconds,
  registerUser,
} from '../utils/auth';

interface LoginViewProps {
  onLogin: (session: AuthSession) => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

type AuthMode = 'login' | 'register';

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: 'VP, Safety & EHS', label: 'Managing Partner / Admin' },
  { value: 'EHS Manager', label: 'Senior Counsel' },
  { value: 'Compliance Auditor', label: 'Compliance Officer' },
  { value: 'Safety Officer', label: 'Associate Attorney' },
  { value: 'Site Supervisor', label: 'Paralegal' },
  { value: 'Field Worker', label: 'Legal Clerk' },
];

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('EHS Manager');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lockoutSeconds, setLockoutSeconds] = useState<number>(() =>
    getRemainingLockoutSeconds()
  );

  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const timer = window.setInterval(() => {
      const remaining = getRemainingLockoutSeconds();
      setLockoutSeconds(remaining);
      if (remaining <= 0) {
        setError(null);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lockoutSeconds]);

  const strength = evaluatePasswordStrength(password);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setError(null);
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'login') {
      if (lockoutSeconds > 0) {
        setError(`Too many failed attempts. Try again in ${lockoutSeconds}s.`);
        return;
      }
      setSubmitting(true);
      try {
        const result = await authenticateUser({ email, password, remember });
        if (result.ok) {
          onLogin(result.session);
        } else {
          setError(result.error);
          if (result.lockedSeconds && result.lockedSeconds > 0) {
            setLockoutSeconds(result.lockedSeconds);
          }
        }
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Registration validation
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please verify and try again.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await registerUser({
        name,
        email,
        password,
        role,
        remember,
      });
      if (result.ok) {
        onLogin(result.session);
      } else {
        setError(result.error);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (demoEmail: string, demoPassword: string) => {
    setMode('login');
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError(null);
  };

  const strengthBarColors = [
    'bg-rose-500',
    'bg-orange-500',
    'bg-amber-400',
    'bg-emerald-400',
    'bg-emerald-300',
  ];

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[#070B14] text-slate-100">
      {/* Architectural grid */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #d4a853 1px, transparent 1px), linear-gradient(to bottom, #d4a853 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Ambient radial gold glow */}
      <div
        className="pointer-events-none fixed left-1/4 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(212,168,83,0.16) 0%, rgba(16,28,56,0.06) 52%, rgba(7,11,20,0) 75%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-10 sm:px-10 lg:grid-cols-12">
        {/* Left Branding & Security Column */}
        <section className="hidden flex-col justify-between lg:col-span-6 lg:flex">
          <div>
            <div className="flex items-center gap-3.5">
              <CaseviaLogo size={52} />
              <div>
                <h1 className="font-display text-2xl font-semibold tracking-[0.2em] text-white">
                  CASEVIA
                </h1>
                <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#e5c986]/85">
                  Legal Intelligence &amp; Case Management
                </p>
              </div>
            </div>

            <h2 className="font-display mt-10 text-4xl font-semibold leading-tight text-white">
              Protected Access for Confidential Legal Work
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300/90">
              Sign in or register your practice account with salted cryptographic
              password protection, rate-limited authentication, and role-based
              access controls.
            </p>

            <div className="mt-9 space-y-4">
              {[
                {
                  icon: KeyRound,
                  title: 'PBKDF2-SHA256 Password Hashing',
                  desc: '100,000 iterations with a unique random salt per account.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Brute-Force Lockout Protection',
                  desc: 'Automatic cooldown after 5 consecutive failed sign-in attempts.',
                },
                {
                  icon: Lock,
                  title: 'Session Expiration Controls',
                  desc: 'Choose between an 8-hour workspace session or 7-day trusted sign-in.',
                },
              ].map((item) => {
                const ItemIcon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-800/80 bg-slate-900/40 p-4 backdrop-blur-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d4a853]/30 bg-[#d4a853]/10 text-[#f5dda0]">
                      <ItemIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-10 text-[11px] uppercase tracking-[0.22em] text-slate-500">
            Confidential · Attorney-Client Privilege Protected
          </p>
        </section>

        {/* Right Authentication Card */}
        <section className="mx-auto w-full max-w-md lg:col-span-6 lg:max-w-lg">
          {/* Mobile Brand Header */}
          <div className="mb-8 flex flex-col items-center text-center lg:hidden">
            <CaseviaLogo size={56} />
            <h1 className="font-display mt-3 text-2xl font-semibold tracking-[0.2em] text-white">
              CASEVIA
            </h1>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.26em] text-[#e5c986]/80">
              Secure Legal Workspace
            </p>
          </div>

          <div className="relative rounded-3xl border border-[#d4a853]/25 bg-gradient-to-b from-[#121a2d]/95 to-[#0b1120]/95 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-8">
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#d4a853]/60 to-transparent" />

            {/* Mode Switcher */}
            <div
              role="tablist"
              aria-label="Authentication mode"
              className="mb-6 grid grid-cols-2 rounded-2xl border border-slate-800 bg-[#070B14]/80 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => switchMode('login')}
                className={`rounded-xl py-2.5 text-sm font-semibold transition ${
                  mode === 'login'
                    ? 'bg-gradient-to-r from-[#c8963e] via-[#d4a853] to-[#e8c675] text-[#070B14] shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => switchMode('register')}
                className={`rounded-xl py-2.5 text-sm font-semibold transition ${
                  mode === 'register'
                    ? 'bg-gradient-to-r from-[#c8963e] via-[#d4a853] to-[#e8c675] text-[#070B14] shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            <div className="mb-6">
              <h2 className="font-display text-2xl font-semibold text-white">
                {mode === 'login' ? 'Welcome back' : 'Register your account'}
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                {mode === 'login'
                  ? 'Enter your credentials to access your Casevia workspace.'
                  : 'Create a secure email and password login for your practice.'}
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-3 text-xs leading-relaxed text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      id="auth-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Mercer"
                      className="w-full rounded-xl border border-slate-700/80 bg-[#070B14]/80 py-2.5 pl-10 pr-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#d4a853] focus:ring-4 focus:ring-[#d4a853]/15"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400"
                >
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    id="auth-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="counsel@casevia.io"
                    className="w-full rounded-xl border border-slate-700/80 bg-[#070B14]/80 py-2.5 pl-10 pr-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#d4a853] focus:ring-4 focus:ring-[#d4a853]/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete={
                      mode === 'login' ? 'current-password' : 'new-password'
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={
                      mode === 'login'
                        ? 'Enter your password'
                        : 'Create a strong password'
                    }
                    className="w-full rounded-xl border border-slate-700/80 bg-[#070B14]/80 py-2.5 pl-10 pr-10 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#d4a853] focus:ring-4 focus:ring-[#d4a853]/15"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#f5dda0]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Live Password Strength Meter on Register */}
                {mode === 'register' && password.length > 0 && (
                  <div className="mt-2.5 space-y-2 rounded-xl border border-slate-800 bg-[#070B14]/60 p-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium text-slate-400">
                        Password strength
                      </span>
                      <span className="font-semibold text-[#f5dda0]">
                        {strength.label}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className={`h-1.5 rounded-full transition-colors ${
                            strength.score >= level
                              ? strengthBarColors[strength.score]
                              : 'bg-slate-800'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1 pt-0.5 text-[11px]">
                      {[
                        { ok: strength.checks.length, text: '8+ characters' },
                        { ok: strength.checks.upper, text: 'Uppercase letter' },
                        { ok: strength.checks.number, text: 'Number' },
                        { ok: strength.checks.special, text: 'Special symbol' },
                      ].map((req) => (
                        <div
                          key={req.text}
                          className={`flex items-center gap-1.5 ${
                            req.ok ? 'text-emerald-300' : 'text-slate-500'
                          }`}
                        >
                          <CheckCircle2 className="h-3 w-3 shrink-0" />
                          <span>{req.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {mode === 'register' && (
                <>
                  <div>
                    <label
                      htmlFor="auth-confirm-password"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400"
                    >
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <input
                        id="auth-confirm-password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        required
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter your password"
                        className="w-full rounded-xl border border-slate-700/80 bg-[#070B14]/80 py-2.5 pl-10 pr-10 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#d4a853] focus:ring-4 focus:ring-[#d4a853]/15"
                      />
                      <button
                        type="button"
                        aria-label={
                          showConfirmPassword
                            ? 'Hide confirm password'
                            : 'Show confirm password'
                        }
                        onClick={() => setShowConfirmPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#f5dda0]"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="auth-role"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400"
                    >
                      Practice Role
                    </label>
                    <select
                      id="auth-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value as UserRole)}
                      className="w-full rounded-xl border border-slate-700/80 bg-[#070B14]/80 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-[#d4a853] focus:ring-4 focus:ring-[#d4a853]/15"
                    >
                      {ROLE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <div className="flex items-center justify-between pt-1">
                <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-600 bg-slate-900 accent-[#d4a853]"
                  />
                  <span>Keep me signed in (7 days)</span>
                </label>
                {lockoutSeconds > 0 && (
                  <span className="text-xs font-semibold text-amber-300">
                    Locked: {lockoutSeconds}s
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting || (mode === 'login' && lockoutSeconds > 0)}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c8963e] via-[#d4a853] to-[#e8c675] px-5 py-3 text-sm font-semibold text-[#070B14] shadow-[0_8px_28px_rgba(212,168,83,0.28)] transition hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {mode === 'login' ? (
                  <>
                    <span>{submitting ? 'Signing in…' : 'Sign In Securely'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    <UserPlus className="h-4 w-4" />
                    <span>
                      {submitting ? 'Creating account…' : 'Create Secure Account'}
                    </span>
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Credentials for Login */}
            {mode === 'login' && (
              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Quick Demo Access
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => fillDemo(DEMO_EMAIL, DEMO_PASS)}
                    className="rounded-xl border border-slate-800 bg-[#070B14]/60 px-3 py-2 text-left text-xs transition hover:border-[#d4a853]/40"
                  >
                    <p className="font-semibold text-[#f5dda0]">Admin Account</p>
                    <p className="mt-0.5 truncate text-[11px] text-slate-400">
                      {DEMO_EMAIL}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => fillDemo(DEMO_USER_EMAIL, DEMO_USER_PASS)}
                    className="rounded-xl border border-slate-800 bg-[#070B14]/60 px-3 py-2 text-left text-xs transition hover:border-[#d4a853]/40"
                  >
                    <p className="font-semibold text-slate-200">Standard User</p>
                    <p className="mt-0.5 truncate text-[11px] text-slate-400">
                      {DEMO_USER_EMAIL}
                    </p>
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
