import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  BookOpen,
  CheckSquare,
  ClipboardCheck,
  FileKey2,
  FolderKanban,
  Gauge,
  GraduationCap,
  ListTodo,
  Plus,
  Radio,
  Scale,
  Search,
  ShieldAlert,
  Siren,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { ModuleId, SaforaState } from '../../types/safety';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: ModuleId) => void;
  onQuickReport: () => void;
  state: SaforaState;
  isAdmin: boolean;
}

const NAV_COMMANDS = [
  { id: 'dashboard', label: 'Go to Dashboard', icon: Activity },
  { id: 'actions', label: 'Go to Smart Search', icon: Search },
  { id: 'monitoring', label: 'Go to AI Legal Assistant', icon: Radio },
  { id: 'followup', label: 'Go to Daily Legal Challenge', icon: Sparkles },
  { id: 'resources', label: 'Go to Indian Legal Library', icon: BookOpen },
  { id: 'permits', label: 'Go to Know Your Rights', icon: Scale },
  { id: 'training', label: 'Go to Real-Life Scenarios', icon: GraduationCap },
  { id: 'readiness', label: 'Go to Decision Quiz', icon: ClipboardCheck },
  { id: 'risk', label: 'Go to Decision Simulator', icon: Scale },
  { id: 'hazards', label: 'Go to Cyber Safety Zone', icon: ShieldAlert },
  { id: 'emergency', label: 'Go to Legal Rights Finder', icon: Siren },
  { id: 'incidents', label: 'Go to Legal Myth Buster', icon: AlertTriangle },
  { id: 'inspections', label: 'Go to Case Study Explorer', icon: ClipboardCheck },
  { id: 'capa', label: 'Go to Legal Vocab Translator', icon: CheckSquare },
  { id: 'projects', label: 'Go to Voice Learning', icon: FolderKanban },
  { id: 'progress', label: 'Go to Progress Tracker', icon: Gauge },
  { id: 'badges', label: 'Go to Achievement Badges', icon: Sparkles },
  { id: 'assets', label: 'Go to Learning Journal', icon: Wrench },
  { id: 'reports', label: 'Go to Bookmarks & History', icon: BarChart3 },
  { id: 'directory', label: 'Go to Legal Help Directory', icon: Siren },
  { id: 'profile', label: 'Go to Profile & Settings', icon: Wrench },
  { id: 'admin', label: 'Go to Access Control (RBAC)', icon: ShieldAlert, adminOnly: true },
] as const;

interface SearchResult {
  key: string;
  title: string;
  subtitle: string;
  badge: string;
  module: ModuleId;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onNavigate,
  onQuickReport,
  state,
  isAdmin,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  const q = query.trim().toLowerCase();

  const availableNav = useMemo(
    () =>
      NAV_COMMANDS.filter((c) => (!('adminOnly' in c) || !c.adminOnly || isAdmin)).filter(
        (c) => !q || c.label.toLowerCase().includes(q)
      ),
    [q, isAdmin]
  );

  const liveResults = useMemo<SearchResult[]>(() => {
    if (!q) return [];
    const results: SearchResult[] = [];

    state.incidents.forEach((i) => {
      if (`${i.id} ${i.title} ${i.area} ${i.type} ${i.reportedBy}`.toLowerCase().includes(q)) {
        results.push({ key: `inc-${i.id}`, title: `${i.id} — ${i.title}`, subtitle: `${i.type} · ${i.area} · ${i.status}`, badge: 'Incident', module: 'incidents' });
      }
    });
    state.inspections.forEach((i) => {
      if (`${i.id} ${i.title} ${i.area} ${i.inspector}`.toLowerCase().includes(q)) {
        results.push({ key: `ins-${i.id}`, title: `${i.id} — ${i.title}`, subtitle: `${i.inspector} · ${i.score}%`, badge: 'Inspection', module: 'inspections' });
      }
    });
    state.permits.forEach((p) => {
      if (`${p.id} ${p.title} ${p.zone} ${p.type}`.toLowerCase().includes(q)) {
        results.push({ key: `ptw-${p.id}`, title: `${p.id} — ${p.title}`, subtitle: `${p.type} · ${p.zone} · ${p.status}`, badge: 'Permit', module: 'permits' });
      }
    });
    state.hazards.forEach((h) => {
      if (`${h.id} ${h.title} ${h.category} ${h.area}`.toLowerCase().includes(q)) {
        results.push({ key: `haz-${h.id}`, title: `${h.id} — ${h.title}`, subtitle: `${h.category} · ${h.controlType}`, badge: 'Hazard', module: 'hazards' });
      }
    });
    state.capa.forEach((c) => {
      if (`${c.id} ${c.title} ${c.owner} ${c.sourceRef}`.toLowerCase().includes(q)) {
        results.push({ key: `capa-${c.id}`, title: `${c.id} — ${c.title}`, subtitle: `Owner: ${c.owner} · ${c.status}`, badge: 'CAPA', module: 'capa' });
      }
    });
    state.projects.forEach((p) => {
      if (`${p.id} ${p.title} ${p.owner} ${p.category}`.toLowerCase().includes(q)) {
        results.push({ key: `prj-${p.id}`, title: `${p.id} — ${p.title}`, subtitle: `Lead: ${p.owner} · ${p.category}`, badge: 'Project', module: 'projects' });
      }
    });
    state.training.forEach((t) => {
      if (`${t.workerName} ${t.course} ${t.department}`.toLowerCase().includes(q)) {
        results.push({ key: `trn-${t.id}`, title: `${t.workerName} — ${t.course}`, subtitle: `${t.department} · ${t.status}`, badge: 'Training', module: 'training' });
      }
    });
    state.assets.forEach((a) => {
      if (`${a.name} ${a.serialNumber} ${a.location} ${a.category}`.toLowerCase().includes(q)) {
        results.push({ key: `ast-${a.id}`, title: `${a.name}`, subtitle: `${a.serialNumber} · ${a.status}`, badge: 'Asset', module: 'assets' });
      }
    });

    return results.slice(0, 12);
  }, [q, state]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[12vh]">
      <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5 dark:border-slate-800">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all incidents, permits, hazards, projects, assets..."
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-white"
          />
          <button
            onClick={onClose}
            className="rounded-md border border-slate-200 px-1.5 py-0.5 text-[11px] font-semibold text-slate-400 dark:border-slate-700"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          <button
            onClick={() => {
              onClose();
              onQuickReport();
            }}
            className="mb-1 flex w-full items-center gap-3 rounded-xl bg-brand-50 px-3 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-100 dark:bg-brand-500/15 dark:text-brand-300 dark:hover:bg-brand-500/25"
          >
            <Plus className="h-4 w-4" />
            Quick Action: Report New Incident or Near-Miss
          </button>

          {liveResults.length > 0 && (
            <>
              <p className="px-3 pb-1.5 pt-2 text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                Matching Records ({liveResults.length})
              </p>
              {liveResults.map((res) => (
                <button
                  key={res.key}
                  onClick={() => {
                    onNavigate(res.module);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {res.title}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {res.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {res.badge}
                  </span>
                </button>
              ))}
            </>
          )}

          {availableNav.length > 0 && (
            <>
              <p className="px-3 pb-1.5 pt-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Modules
              </p>
              {availableNav.map((cmd) => {
                const Icon = cmd.icon;
                return (
                  <button
                    key={cmd.id}
                    onClick={() => {
                      onNavigate(cmd.id);
                      onClose();
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Icon className="h-4 w-4 text-slate-400" />
                    {cmd.label}
                  </button>
                );
              })}
            </>
          )}

          {availableNav.length === 0 && liveResults.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-slate-400">
              No matching records or modules found for "{query}".
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
