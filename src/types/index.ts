// === مدل داده پلتفرم مدیریت تحول باشگاه کوروش ===

export type Department =
  | "sales"
  | "operations"
  | "training"
  | "finance"
  | "marketing";

export type RoleCode =
  | "BO"
  | "EM"
  | "OM"
  | "MS"
  | "HC"
  | "CO"
  | "MC"
  | "FD"
  | "FIN"
  | "MKT"
  | "MNT"
  | "CLS"
  | "SEC";

export type AuthorityLevel = "low" | "medium" | "high";

export type PersonStatus = "active" | "vacant" | "temporary";

export type WorkflowCategory =
  | "member-revenue"
  | "daily-ops"
  | "support-control";

export type RiskLevel = "critical" | "high" | "medium" | "low";

export type StepType = "start" | "task" | "decision" | "control" | "end";

export type ActionStatus =
  | "not-started"
  | "in-progress"
  | "blocked"
  | "in-review"
  | "done";

export type RaciValue = "A" | "R" | "C" | "I" | null;

export type ChecklistSection =
  | "opening"
  | "during-shift"
  | "closing"
  | "weekly";

export type ViewMode = "as-is" | "to-be" | "compare";

export type UserPersona = "executive" | "manager" | "employee";

export type TransformationPhase = 0 | 1 | 2 | 3;

export type EvidenceType = "file" | "link" | "note";

export interface Role {
  id: string;
  title: string;
  code: RoleCode;
  department: Department;
  reportsTo: string | null;
  purpose: string;
  responsibilities: string[];
  kpis: KPI[];
  authorityLevel: AuthorityLevel;
  icon?: string;
}

export interface KPI {
  label: string;
  target: string;
  current?: string;
  unit?: string;
}

export interface Person {
  id: string;
  fullName: string;
  avatarUrl?: string;
  assignedRoleIds: string[];
  status: PersonStatus;
}

export interface WorkflowStep {
  id: string;
  order: number;
  title: string;
  ownerRoleId: string;
  input: string;
  output: string;
  sla?: string;
  isExceptionPath?: boolean;
  type: StepType;
  nextStepIds: string[];
  controlPoint?: string;
}

export interface Workflow {
  id: string;
  title: string;
  category: WorkflowCategory;
  ownerRoleId: string;
  purpose: string;
  trigger: string;
  finalOutput: string;
  frequency?: string;
  riskLevel: RiskLevel;
  maturityScore: number;
  steps: WorkflowStep[];
  asIsProblems?: string[];
  toBeImprovements?: string[];
}

export interface ProcessGap {
  id: string;
  workflowId: string;
  departmentId: Department;
  currentProblem: string;
  targetState: string;
  expectedImpact: string;
  riskLevel: RiskLevel;
  relatedActionIds: string[];
}

export interface Evidence {
  id: string;
  title: string;
  type: EvidenceType;
}

export interface TransformationAction {
  id: string;
  title: string;
  gapId: string;
  ownerRoleId: string;
  contributorRoleIds: string[];
  phase: TransformationPhase;
  status: ActionStatus;
  weight: number;
  progress: number;
  startDate?: string;
  dueDate?: string;
  blocker?: string;
  nextAction?: string;
  evidence: Evidence[];
}

export interface RaciEntry {
  processId: string;
  processName: string;
  category: string;
  assignments: Record<string, RaciValue>;
}

export interface ChecklistItem {
  id: string;
  section: ChecklistSection;
  label: string;
  riskLevel: RiskLevel;
  completed?: boolean;
}

export interface DepartmentInfo {
  id: Department;
  title: string;
  color: string;
  icon: string;
  maturityScore: number;
}

export interface ProcessLevel {
  id: string;
  title: string;
  level: 0 | 1 | 2;
  parentId?: string;
  children?: ProcessLevel[];
  category?: "main" | "management" | "support";
  maturityScore?: number;
  riskLevel?: RiskLevel;
  workflowId?: string;
}

export interface TransformationPhaseInfo {
  phase: TransformationPhase;
  title: string;
  description: string;
  achievements: string[];
  remainingActions: string[];
  completionPercent: number;
}

export interface OrgChartNode {
  roleId: string;
  personId?: string;
  isNewInToBe?: boolean;
  isRemovedInToBe?: boolean;
  isChangedInToBe?: boolean;
}

export interface MaturityDimension {
  id: string;
  title: string;
}

export interface MaturityCell {
  departmentId: Department;
  dimensionId: string;
  score: number;
  maxScore: number;
}
