import React from 'react';
import {
  Activity,
  Award,
  BookMarked,
  BookOpen,
  BookText,
  Bot,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Compass,
  GitBranch,
  GraduationCap,
  Headphones,
  History,
  Landmark,
  LogOut,
  PhoneCall,
  Scale,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { ModuleId } from '../../types/safety';
import { AccessLevel } from '../../utils/rbac';
import { CaseviaLogo } from '../ui/CaseviaLogo';

export interface NavItem {
  id: ModuleId;
  label: string;
  group: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

interface SidebarProps {
  active: ModuleId;
  onSelect: (id: ModuleId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  counts: {
    openIncidents: number;
    pendingPermits: number;
    openCapa: number;
    overdueTraining: number;
  };
  user: {
    name: string;
    role: string;
    initials: string;
    accessLevel: AccessLevel;
  };
  onLogout: () => void;
}

export const CaseviaBrandHeader: React.FC<{ collapsed?: boolean }> = ({ collapsed }) => (
  <div className="flex items-center gap-3">
    <CaseviaLogo size={36} className="shrink-0" />
    {!collapsed && (
      <div className="leading-tight">
        <div className="flex items-center gap-1.5">
          <span className="font-display text-[17px] font-semibold tracking-[0.12em] text-slate-900 dark:text-white">
            CASEVIA
          </span>
          <span className="rounded bg-[#d4a853]/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9a7024] dark:text-[#f5dda0]">
            LAW
          </span>
        </div>
        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          Legal Awareness
        </p>
      </div>
    )}
  </div>
);

export const Sidebar: React.FC<SidebarProps> = ({
  active,
  onSelect,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  user,
  onLogout,
}) => {
  const isAdmin = user.accessLevel === 'admin';

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', group: 'Core', icon: Activity },
    { id: 'actions', label: 'Smart Search', group: 'Core', icon: Search },
    { id: 'monitoring', label: 'AI Legal Assistant', group: 'Core', icon: Bot },
    { id: 'followup', label: 'Daily Challenge', group: 'Core', icon: Sparkles },

    { id: 'resources', label: 'Indian Legal Library', group: 'Learn & Practice', icon: BookOpen },
    { id: 'permits', label: 'Know Your Rights', group: 'Learn & Practice', icon: Scale },
    { id: 'training', label: 'Real-Life Scenarios', group: 'Learn & Practice', icon: GraduationCap },
    { id: 'readiness', label: 'Decision Quiz', group: 'Learn & Practice', icon: ClipboardCheck },
    { id: 'risk', label: 'Decision Simulator', group: 'Learn & Practice', icon: GitBranch },

    { id: 'hazards', label: 'Cyber Safety Zone', group: 'Explore & Tools', icon: ShieldAlert },
    { id: 'emergency', label: 'Rights Finder', group: 'Explore & Tools', icon: Compass },
    { id: 'incidents', label: 'Legal Myth Buster', group: 'Explore & Tools', icon: ShieldCheck },
    { id: 'inspections', label: 'Case Study Explorer', group: 'Explore & Tools', icon: Landmark },
    { id: 'capa', label: 'Vocab Translator', group: 'Explore & Tools', icon: BookText },
    { id: 'projects', label: 'Voice Learning', group: 'Explore & Tools', icon: Headphones },

    { id: 'progress', label: 'Progress Tracker', group: 'My Journey', icon: TrendingUp },
    { id: 'badges', label: 'Achievement Badges', group: 'My Journey', icon: Award },
    { id: 'assets', label: 'Learning Journal', group: 'My Journey', icon: BookMarked },
    { id: 'reports', label: 'Bookmarks & History', group: 'My Journey', icon: History },

    { id: 'directory', label: 'Legal Help Directory', group: 'Support & Settings', icon: PhoneCall },
    { id: 'profile', label: 'Profile & Settings', group: 'Support & Settings', icon: Settings },

    ...(isAdmin
      ? [{ id: 'admin' as ModuleId, label: 'Access Control', group: 'Administration', icon: ShieldCheck }]
      : []),
  ];

  const groups = isAdmin
    ? ['Core', 'Learn & Practice', 'Explore & Tools', 'My Journey', 'Support & Settings', 'Administration']
    : ['Core', 'Learn & Practice', 'Explore & Tools', 'My Journey', 'Support & Settings'];

  const renderContent = (isMobile = false) => (
    <div className="flex h-full flex-col bg-white dark:bg-slate-925">
      <div className="flex h-16 items-center justify-between border-b border-slate-100 px-4 dark:border-slate-800/80">
        <CaseviaBrandHeader collapsed={!isMobile && collapsed} />
        {isMobile ? (
          <button
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            onClick={onToggleCollapse}
            className="hidden rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 lg:inline-flex dark:hover:bg-slate-800 dark:hover:text-slate-200"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {groups.map((group) => (
          <div key={group}>
            {(!collapsed || isMobile) && (
              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                {group}
              </p>
            )}
            <div className="space-y-1">
              {navItems
                .filter((item) => item.group === group)
                .map((item) => {
                  const Icon = item.icon;
                  const isActive = active === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onSelect(item.id);
                        if (isMobile) onCloseMobile();
                      }}
                      title={!isMobile && collapsed ? item.label : undefined}
                      className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#d4a853]/15 text-[#9a7024] shadow-sm ring-1 ring-[#d4a853]/30 dark:bg-[#d4a853]/15 dark:text-[#f5dda0] dark:ring-[#d4a853]/30'
                          : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-3 truncate">
                        <Icon
                          className={`h-[18px] w-[18px] shrink-0 transition ${
                            isActive
                              ? 'text-[#b8862d] dark:text-[#f5dda0]'
                              : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                          }`}
                        />
                        {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </nav>

      {(!collapsed || isMobile) && (
        <div className="border-t border-slate-100 p-4 dark:border-slate-800/80">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5 dark:bg-slate-900">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#c8963e] to-[#9e7328] text-xs font-bold text-[#070b14]">
              {user.initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {user.name}
                </p>
                <span
                  className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${
                    isAdmin
                      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                  }`}
                >
                  {isAdmin ? 'Admin' : 'User'}
                </span>
              </div>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                {user.role}
              </p>
            </div>
            <button
              onClick={onLogout}
              title="Sign out"
              aria-label="Sign out"
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <aside
        className={`hidden shrink-0 border-r border-slate-200/80 transition-all duration-200 lg:block dark:border-slate-800/80 ${
          collapsed ? 'w-[74px]' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{renderContent(false)}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onCloseMobile} />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-slate-200 shadow-2xl dark:border-slate-800">
            {renderContent(true)}
          </aside>
        </div>
      )}
    </>
  );
};
