import { ModuleId } from '../types/safety';

export type AccessLevel = 'admin' | 'user';

export type Permission =
  | 'view_dashboard'
  | 'report_incident'
  | 'manage_incident_status'
  | 'run_inspection'
  | 'request_permit'
  | 'approve_permit'
  | 'manage_hazards'
  | 'manage_capa'
  | 'renew_training'
  | 'inspect_asset'
  | 'view_reports'
  | 'export_csv'
  | 'manage_users';

const ADMIN_PERMISSIONS: ReadonlySet<Permission> = new Set([
  'view_dashboard',
  'report_incident',
  'manage_incident_status',
  'run_inspection',
  'request_permit',
  'approve_permit',
  'manage_hazards',
  'manage_capa',
  'renew_training',
  'inspect_asset',
  'view_reports',
  'export_csv',
  'manage_users',
]);

const USER_PERMISSIONS: ReadonlySet<Permission> = new Set([
  'view_dashboard',
  'report_incident',
  'run_inspection',
  'request_permit',
  'inspect_asset',
]);

export function hasPermission(level: AccessLevel, permission: Permission): boolean {
  return level === 'admin'
    ? ADMIN_PERMISSIONS.has(permission)
    : USER_PERMISSIONS.has(permission);
}

export function canAccessModule(level: AccessLevel, moduleId: ModuleId): boolean {
  if (moduleId === 'admin') return level === 'admin';
  return true;
}

export function deriveAccessLevel(role: string): AccessLevel {
  const normalized = role.toLowerCase();
  if (normalized.includes('vp') || normalized.includes('ehs manager') || normalized.includes('admin')) {
    return 'admin';
  }
  return 'user';
}

export const PERMISSION_MATRIX: {
  label: string;
  description: string;
  permission: Permission;
}[] = [
  {
    label: 'Command Center Dashboard',
    description: 'View live KPIs, safety trends, and site compliance metrics',
    permission: 'view_dashboard',
  },
  {
    label: 'Report Incidents & Near-Misses',
    description: 'Submit new safety events from the floor or quick menu',
    permission: 'report_incident',
  },
  {
    label: 'Update Investigation Status & Close Events',
    description: 'Move incidents through Investigating, Pending CAPA, and Closed',
    permission: 'manage_incident_status',
  },
  {
    label: 'Run Safety Inspections',
    description: 'Complete interactive floor walk and audit checklists',
    permission: 'run_inspection',
  },
  {
    label: 'Request Permit to Work (PTW)',
    description: 'Submit new hot work, confined space, or LOTO permit requests',
    permission: 'request_permit',
  },
  {
    label: 'Approve, Suspend & Close Permits',
    description: 'Authorize or halt active high-risk work permits',
    permission: 'approve_permit',
  },
  {
    label: 'Register & Modify Hazards',
    description: 'Add new entries to the 5×5 Hazard & Risk Register',
    permission: 'manage_hazards',
  },
  {
    label: 'Create & Close CAPA Actions',
    description: 'Assign corrective actions and verify final closure',
    permission: 'manage_capa',
  },
  {
    label: 'Renew Worker Certifications',
    description: 'Approve and extend expired safety training credentials',
    permission: 'renew_training',
  },
  {
    label: 'Log Safety Asset Checks',
    description: 'Record routine inspections for extinguishers, AEDs, and kits',
    permission: 'inspect_asset',
  },
  {
    label: 'Reports & CSV Exports',
    description: 'Access OSHA 300 logs, ISO 45001 packs, and CSV downloads',
    permission: 'export_csv',
  },
  {
    label: 'User & Role Access Control',
    description: 'View registered accounts and promote/demote Admin access',
    permission: 'manage_users',
  },
];
