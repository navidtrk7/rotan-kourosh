import { z } from "zod";

// === Zod Schemas ===

const departmentSchema = z.enum([
  "sales",
  "operations",
  "training",
  "finance",
  "marketing",
]);

const roleCodeSchema = z.enum([
  "BO", "EM", "OM", "MS", "HC", "CO", "MC", "FD", "FIN", "MKT", "MNT", "CLS", "SEC",
]);

const authorityLevelSchema = z.enum(["low", "medium", "high"]);
const personStatusSchema = z.enum(["active", "vacant", "temporary"]);
const workflowCategorySchema = z.enum(["member-revenue", "daily-ops", "support-control"]);
const riskLevelSchema = z.enum(["critical", "high", "medium", "low"]);
const stepTypeSchema = z.enum(["start", "task", "decision", "control", "end"]);
const actionStatusSchema = z.enum(["not-started", "in-progress", "blocked", "in-review", "done"]);
const raciValueSchema = z.enum(["A", "R", "C", "I", "A/R"]).nullable();
const checklistSectionSchema = z.enum(["opening", "during-shift", "closing", "weekly"]);
const evidenceTypeSchema = z.enum(["file", "link", "note"]);

export const kpiSchema = z.object({
  label: z.string().min(1),
  target: z.string().min(1),
  current: z.string().optional(),
  unit: z.string().optional(),
});

export const roleSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  code: roleCodeSchema,
  department: departmentSchema,
  reportsTo: z.string().nullable(),
  purpose: z.string().min(1),
  responsibilities: z.array(z.string().min(1)).min(1),
  kpis: z.array(kpiSchema),
  authorityLevel: authorityLevelSchema,
  icon: z.string().optional(),
});

export const personSchema = z.object({
  id: z.string().min(1),
  fullName: z.string().min(1),
  avatarUrl: z.string().optional(),
  assignedRoleIds: z.array(z.string()),
  status: personStatusSchema,
});

export const workflowStepSchema = z.object({
  id: z.string().min(1),
  order: z.number().int().min(0),
  title: z.string().min(1),
  ownerRoleId: z.string().min(1),
  input: z.string(),
  output: z.string(),
  sla: z.string().optional(),
  isExceptionPath: z.boolean().optional(),
  type: stepTypeSchema,
  nextStepIds: z.array(z.string()),
  controlPoint: z.string().optional(),
});

export const workflowSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  category: workflowCategorySchema,
  ownerRoleId: z.string().min(1),
  purpose: z.string().min(1),
  trigger: z.string().min(1),
  finalOutput: z.string().min(1),
  frequency: z.string().optional(),
  riskLevel: riskLevelSchema,
  maturityScore: z.number().min(0).max(100),
  steps: z.array(workflowStepSchema).min(1),
  asIsProblems: z.array(z.string()).optional(),
  toBeImprovements: z.array(z.string()).optional(),
});

export const processGapSchema = z.object({
  id: z.string().min(1),
  workflowId: z.string().min(1),
  departmentId: departmentSchema,
  currentProblem: z.string().min(1),
  targetState: z.string().min(1),
  expectedImpact: z.string().min(1),
  riskLevel: riskLevelSchema,
  relatedActionIds: z.array(z.string()),
});

export const evidenceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  type: evidenceTypeSchema,
});

export const transformationActionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  gapId: z.string().min(1),
  ownerRoleId: z.string().min(1),
  contributorRoleIds: z.array(z.string()),
  phase: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
  status: actionStatusSchema,
  weight: z.number().min(0),
  progress: z.number().min(0).max(100),
  startDate: z.string().optional(),
  dueDate: z.string().optional(),
  blocker: z.string().optional(),
  nextAction: z.string().optional(),
  evidence: z.array(evidenceSchema),
});

export const raciEntrySchema = z.object({
  processId: z.string().min(1),
  processName: z.string().min(1),
  category: z.string().min(1),
  assignments: z.record(z.string(), raciValueSchema),
});

export const checklistItemSchema = z.object({
  id: z.string().min(1),
  section: checklistSectionSchema,
  label: z.string().min(1),
  riskLevel: riskLevelSchema,
  completed: z.boolean().optional(),
});

// === Validation helpers ===

export function validateRaciEntry(entry: z.infer<typeof raciEntrySchema>): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  const accountables = Object.entries(entry.assignments).filter(
    ([, v]) => v === "A" || v === "A/R"
  );

  if (accountables.length === 0) {
    errors.push(
      `فرایند «${entry.processName}» فاقد نقش Accountable است`
    );
  }
  if (accountables.length > 1) {
    errors.push(
      `فرایند «${entry.processName}» بیش از یک Accountable دارد: ${accountables.map(([k]) => k).join(", ")}`
    );
  }

  return { valid: errors.length === 0, errors };
}

export function validateAllData(data: {
  roles: z.infer<typeof roleSchema>[];
  workflows: z.infer<typeof workflowSchema>[];
  raciEntries: z.infer<typeof raciEntrySchema>[];
  actions: z.infer<typeof transformationActionSchema>[];
}) {
  const errors: string[] = [];

  // Validate each role
  for (const role of data.roles) {
    const result = roleSchema.safeParse(role);
    if (!result.success) {
      errors.push(`نقش ${role.id}: ${result.error.message}`);
    }
  }

  // Validate each workflow
  const roleIds = new Set(data.roles.map((r) => r.id));
  for (const wf of data.workflows) {
    const result = workflowSchema.safeParse(wf);
    if (!result.success) {
      errors.push(`ورکفلو ${wf.id}: ${result.error.message}`);
    }
    if (!roleIds.has(wf.ownerRoleId)) {
      errors.push(
        `ورکفلو ${wf.id}: مالک فرایند «${wf.ownerRoleId}» در نقش‌ها وجود ندارد`
      );
    }
  }

  // Validate RACI entries
  for (const entry of data.raciEntries) {
    const raciResult = validateRaciEntry(entry);
    if (!raciResult.valid) {
      errors.push(...raciResult.errors);
    }
  }

  return { valid: errors.length === 0, errors };
}
