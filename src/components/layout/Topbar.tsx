import React, { useState, useRef, useEffect } from 'react';
import {
  Bell,
  Building2,
  Menu,
  Moon,
  Plus,
  Search,
  Sun,
  CheckCheck,
  AlertCircle,
  AlertTriangle,
  Info,
  CheckCircle2,
  Shield,
  User as UserIcon,
} from 'lucide-react';
import { ModuleId, NotificationItem, SiteId } from '../../types/safety';
import { SITES } from '../../data/seedData';
import { AccessLevel } from '../../utils/rbac';

interface TopbarProps {
  siteFilter: SiteId;
  onSiteChange: (site: SiteId) => void;
  darkMode: boolean;
  onToggleDark: () => void;
  onOpenMobileMenu: () => void;
  onOpenCommand: () => void;
  onQuickReport: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onNavigate: (module: ModuleId) => void;
  accessLevel: AccessLevel;
}

export const Topbar: React.FC<TopbarProps> = ({
  siteFilter,
  onSiteChange,
  darkMode,
  onToggleDark,
  onOpenMobileMenu,
  onOpenCommand,
  onQuickReport,
  notifications,
  onMarkAllRead,
  onNavigate,
  accessLevel,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const iconFor = (type: NotificationItem['type']) => {
    if (type === 'alert') return <AlertCircle className="h-4 w-4 text-rose-500" />;
    if (type === 'warning') return <AlertTriangle className="h-4 w-4 text-amber-500" />;
    if (type === 'success') return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
    return <Info className="h-4 w-4 text-sky-500" />;
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-md lg:px-6 dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Search / Command palette trigger */}
        <button
          onClick={onOpenCommand}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition hover:border-slate-300 hover:bg-white sm:w-64 sm:justify-start sm:gap-2.5 sm:px-3.5 lg:w-80 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700"
          aria-label="Global search"
        >
          <Search className="h-4 w-4 shrink-0" />
          <span className="hidden flex-1 text-left text-sm sm:inline">Search laws, rights &amp; cases...</span>
          <kbd className="hidden rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 sm:inline dark:border-slate-700 dark:bg-slate-800">
            Ctrl K
          </kbd>
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Role Badge */}
        <span
          className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider sm:inline-flex ${
            accessLevel === 'admin'
              ? 'bg-amber-500/15 text-amber-700 ring-1 ring-inset ring-amber-500/25 dark:text-amber-300'
              : 'bg-sky-500/15 text-sky-700 ring-1 ring-inset ring-sky-500/25 dark:text-sky-300'
          }`}
        >
          {accessLevel === 'admin' ? <Shield className="h-3 w-3" /> : <UserIcon className="h-3 w-3" />}
          {accessLevel === 'admin' ? 'Admin' : 'User'}
        </span>

        {/* Site Selector (visible on mobile & desktop) */}
        <div className="relative flex items-center">
          <Building2 className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400 sm:left-3 sm:h-4 sm:w-4" />
          <select
            value={siteFilter}
            onChange={(e) => onSiteChange(e.target.value as SiteId)}
            aria-label="Filter by site"
            className="h-9 max-w-[130px] rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-6 text-xs font-semibold text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 sm:max-w-none sm:pl-9 sm:pr-8 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="all">All Sites (4)</option>
            {SITES.map((site) => (
              <option key={site.id} value={site.id}>
                {site.name}
              </option>
            ))}
          </select>
        </div>

        {/* Notifications */}
        <div className="relative" ref={popoverRef}>
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:w-96 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">Alerts & Feed</span>
                  {unreadCount > 0 && (
                    <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[11px] font-bold text-rose-600 dark:text-rose-300">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <button
                  onClick={onMarkAllRead}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400"
                >
                  <CheckCheck className="h-3.5 w-3.5" /> Mark all read
                </button>
              </div>
              <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => {
                      onNavigate(n.module);
                      setNotifOpen(false);
                    }}
                    className={`flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/60 ${
                      !n.read ? 'bg-brand-50/40 dark:bg-brand-500/5' : ''
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">{iconFor(n.type)}</div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          {n.title}
                        </p>
                        <span className="shrink-0 text-[11px] text-slate-400">{n.time}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{n.message}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dark mode */}
        <button
          onClick={onToggleDark}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="Toggle theme"
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Quick Scenario Practice button */}
        <button
          onClick={() => onNavigate('training')}
          className="safora-btn-primary h-9 px-3.5 py-0 text-xs sm:text-sm"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Practice Scenario</span>
        </button>
      </div>
    </header>
  );
};
