export type ModuleId =
  | 'dashboard'
  | 'monitoring'
  | 'incidents'
  | 'inspections'
  | 'permits'
  | 'hazards'
  | 'risk'
  | 'capa'
  | 'projects'
  | 'readiness'
  | 'followup'
  | 'actions'
  | 'training'
  | 'assets'
  | 'emergency'
  | 'resources'
  | 'reports'
  | 'progress'
  | 'badges'
  | 'directory'
  | 'profile'
  | 'admin';

export type SiteId = 'all' | 'austin' | 'houston' | 'denver' | 'detroit';

export interface Site {
  id: Exclude<SiteId, 'all'>;
  name: string;
  location: string;
  manager: string;
  workers: number;
  compliance: number;
  daysSafe: number;
}

export type Severity = 'Critical' | 'High' | 'Medium' | 'Low';
export type IncidentStatus = 'Open' | 'Investigating' | 'Pending CAPA' | 'Closed';
export type IncidentType =
  | 'Injury'
  | 'Near-Miss'
  | 'Property Damage'
  | 'Environmental'
  | 'Electrical'
  | 'Fire/Spill';

export interface Incident {
  id: string;
  title: string;
  siteId: Exclude<SiteId, 'all'>;
  area: string;
  type: IncidentType;
  severity: Severity;
  status: IncidentStatus;
  reportedBy: string;
  reportedAt: string;
  description: string;
  rootCause?: string;
  immediateAction: string;
  injuries: number;
  recordable: boolean;
}

export type InspectionStatus = 'Passed' | 'Action Required' | 'Scheduled' | 'Failed';

export interface ChecklistItem {
  id: string;
  label: string;
  category: string;
  result: 'pass' | 'fail' | 'na' | 'pending';
  note?: string;
}

export interface Inspection {
  id: string;
  title: string;
  template: string;
  siteId: Exclude<SiteId, 'all'>;
  area: string;
  inspector: string;
  date: string;
  score: number;
  status: InspectionStatus;
  findings: number;
  checklist: ChecklistItem[];
}

export type PermitType =
  | 'Hot Work'
  | 'Confined Space'
  | 'Working at Height'
  | 'Electrical LOTO'
  | 'Excavation';

export type PermitStatus = 'Pending' | 'Active' | 'Suspended' | 'Closed';

export interface Permit {
  id: string;
  title: string;
  type: PermitType;
  siteId: Exclude<SiteId, 'all'>;
  zone: string;
  requester: string;
  approver: string;
  validFrom: string;
  validUntil: string;
  status: PermitStatus;
  riskLevel: Severity;
  gasTestRequired: boolean;
  ppeRequired: string[];
  workersCount: number;
}

export type ControlType =
  | 'Elimination'
  | 'Substitution'
  | 'Engineering'
  | 'Administrative'
  | 'PPE';

export interface Hazard {
  id: string;
  title: string;
  category: string;
  siteId: Exclude<SiteId, 'all'>;
  area: string;
  likelihood: 1 | 2 | 3 | 4 | 5;
  severity: 1 | 2 | 3 | 4 | 5;
  residualLikelihood: 1 | 2 | 3 | 4 | 5;
  residualSeverity: 1 | 2 | 3 | 4 | 5;
  controlType: ControlType;
  controls: string;
  owner: string;
  lastReviewed: string;
}

export type CapaStatus = 'Open' | 'In Progress' | 'Verification' | 'Closed';

export interface CapaAction {
  id: string;
  title: string;
  description: string;
  sourceRef: string;
  siteId: Exclude<SiteId, 'all'>;
  owner: string;
  priority: Severity;
  status: CapaStatus;
  dueDate: string;
  createdAt: string;
}

export type CertStatus = 'Valid' | 'Expiring Soon' | 'Overdue';

export interface TrainingRecord {
  id: string;
  workerName: string;
  role: string;
  department: string;
  siteId: Exclude<SiteId, 'all'>;
  course: string;
  completedDate: string;
  expiryDate: string;
  status: CertStatus;
  progress: number;
}

export type AssetStatus = 'Operational' | 'Due Soon' | 'Out of Service';

export interface SafetyAsset {
  id: string;
  name: string;
  category: 'Fire Safety' | 'Fall Protection' | 'Gas Detection' | 'Machinery' | 'Medical' | 'Spill Control';
  serialNumber: string;
  siteId: Exclude<SiteId, 'all'>;
  location: string;
  lastInspection: string;
  nextInspection: string;
  status: AssetStatus;
}

export interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  siteId: Exclude<SiteId, 'all'> | 'global';
  phone: string;
  radioChannel: string;
  available: string;
}

export interface EmergencyDrill {
  id: string;
  title: string;
  type: 'Fire Evacuation' | 'Chemical Spill' | 'Medical Response' | 'Active Hazard';
  siteId: Exclude<SiteId, 'all'>;
  date: string;
  participants: number;
  evacuationTime: string;
  score: number;
  notes: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'alert' | 'warning' | 'info' | 'success';
  read: boolean;
  module: ModuleId;
}

export interface ProjectMilestone {
  id: string;
  label: string;
  done: boolean;
  assignee?: string;
  dueDate?: string;
}

export interface SafetyProject {
  id: string;
  title: string;
  siteId: Exclude<SiteId, 'all'>;
  owner: string;
  team?: string[];
  dueDate: string;
  category: string;
  milestones: ProjectMilestone[];
}

export interface ReadinessDomainScore {
  domain: string;
  score: number; // 0-100
}

export interface ReadinessAssessment {
  id: string;
  title: string;
  siteId: Exclude<SiteId, 'all'>;
  assessor: string;
  date: string;
  overallScore: number;
  grade: 'Ready' | 'Conditional' | 'Not Ready';
  domains: ReadinessDomainScore[];
  notes?: string;
}

export interface SaforaState {
  incidents: Incident[];
  inspections: Inspection[];
  permits: Permit[];
  hazards: Hazard[];
  capa: CapaAction[];
  projects: SafetyProject[];
  readiness: ReadinessAssessment[];
  training: TrainingRecord[];
  assets: SafetyAsset[];
  notifications: NotificationItem[];
}
