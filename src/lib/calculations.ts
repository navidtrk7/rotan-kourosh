import type { TransformationAction, RaciEntry } from "@/types";

/**
 * محاسبه درصد کلی تحول بر اساس میانگین وزنی اقدامات
 * اقدامات با وضعیت done ولی بدون evidence حساب نمی‌شوند
 */
export function calculateOverallProgress(
  actions: TransformationAction[]
): number {
  const validActions = actions.filter((a) => a.weight > 0);
  if (validActions.length === 0) return 0;

  const totalWeight = validActions.reduce((sum, a) => sum + a.weight, 0);
  if (totalWeight === 0) return 0;

  const weightedProgress = validActions.reduce((sum, a) => {
    // اگر done است ولی evidence ندارد، progress واقعی ۹۰٪ محسوب شود
    const effectiveProgress =
      a.status === "done" && a.evidence.length === 0
        ? Math.min(a.progress, 90)
        : a.progress;
    return sum + effectiveProgress * a.weight;
  }, 0);

  return Math.round(weightedProgress / totalWeight);
}

/**
 * محاسبه درصد تحول یک واحد خاص
 */
export function calculateDepartmentProgress(
  actions: TransformationAction[],
  departmentRoleIds: string[]
): number {
  const deptActions = actions.filter((a) =>
    departmentRoleIds.includes(a.ownerRoleId)
  );
  return calculateOverallProgress(deptActions);
}

/**
 * پارس ایمن تاریخ ISO (جلوگیری از تفسیر اشتباه تاریخ‌های شمسی 13xx/14xx به‌عنوان میلادی)
 */
export function parseSafeIsoDate(dateStr?: string): Date | null {
  if (!dateStr) return null;
  const trimmed = dateStr.trim();
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(trimmed);
  if (!isoMatch) return null;

  const year = Number(isoMatch[1]);
  const month = Number(isoMatch[2]);
  const day = Number(isoMatch[3]);
  if (year < 1900 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const parsed = new Date(year, month - 1, day, 23, 59, 59, 999);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * نمایش تاریخ به فرمت فارسی/شمسی (در صورت ISO بودن)
 */
export function formatPersianDate(dateStr?: string): string {
  if (!dateStr) return "—";
  const parsed = parseSafeIsoDate(dateStr);
  if (!parsed) return dateStr;
  try {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(parsed);
  } catch {
    return dateStr;
  }
}

/**
 * تشخیص وضعیت نمایشی اقدام
 */
export function getDisplayStatus(
  action: TransformationAction,
  now: Date = new Date()
): TransformationAction["status"] | "overdue" {
  if (action.status === "done") return "done";

  const due = parseSafeIsoDate(action.dueDate);
  if (due && due < now) {
    return "overdue";
  }

  return action.status;
}

/**
 * آیا اقدام مسدود است؟
 */
export function isBlocked(action: TransformationAction): boolean {
  return action.status === "blocked" && !!action.blocker;
}

/**
 * آیا اقدام عقب‌افتاده است؟
 */
export function isOverdue(action: TransformationAction): boolean {
  return getDisplayStatus(action) === "overdue";
}

/**
 * آیا اقدام فاقد شواهد است؟
 */
export function isMissingEvidence(action: TransformationAction): boolean {
  return action.status === "done" && action.evidence.length === 0;
}

/**
 * اعتبارسنجی RACI: هر فرایند باید دقیقاً یک Accountable (A یا A/R) داشته باشد
 */
export function validateRaciAccountable(entry: RaciEntry): {
  valid: boolean;
  accountableCount: number;
  accountableRoles: string[];
} {
  const accountableRoles = Object.entries(entry.assignments)
    .filter(([, value]) => value === "A" || value === "A/R")
    .map(([key]) => key);

  return {
    valid: accountableRoles.length === 1,
    accountableCount: accountableRoles.length,
    accountableRoles,
  };
}

/**
 * محاسبه آمار کلی داشبورد
 */
export function calculateDashboardStats(actions: TransformationAction[]) {
  const total = actions.length;
  const done = actions.filter((a) => a.status === "done").length;
  const inProgress = actions.filter((a) => a.status === "in-progress").length;
  const blocked = actions.filter((a) => a.status === "blocked").length;
  const overdue = actions.filter(isOverdue).length;
  const missingEvidence = actions.filter(isMissingEvidence).length;

  return {
    total,
    done,
    inProgress,
    blocked,
    overdue,
    missingEvidence,
    overallProgress: calculateOverallProgress(actions),
  };
}

/**
 * فیلتر اقدامات بر اساس فاز
 */
export function getActionsByPhase(
  actions: TransformationAction[],
  phase: number
): TransformationAction[] {
  return actions.filter((a) => a.phase === phase);
}

/**
 * رنگ وضعیت
 */
export function getStatusColor(
  status: TransformationAction["status"] | "overdue"
): string {
  const colors: Record<string, string> = {
    "not-started": "var(--color-muted)",
    "in-progress": "var(--color-info)",
    blocked: "var(--color-danger)",
    "in-review": "var(--color-warning)",
    done: "var(--color-success)",
    overdue: "var(--color-danger)",
  };
  return colors[status] ?? "var(--color-muted)";
}

/**
 * برچسب فارسی وضعیت
 */
export function getStatusLabel(
  status: TransformationAction["status"] | "overdue"
): string {
  const labels: Record<string, string> = {
    "not-started": "شروع نشده",
    "in-progress": "در حال انجام",
    blocked: "مسدود",
    "in-review": "در حال بررسی",
    done: "انجام شده",
    overdue: "عقب‌افتاده",
  };
  return labels[status] ?? status;
}

/**
 * برچسب فارسی ریسک
 */
export function getRiskLabel(risk: string): string {
  const labels: Record<string, string> = {
    critical: "بحرانی",
    high: "بالا",
    medium: "متوسط",
    low: "پایین",
  };
  return labels[risk] ?? risk;
}

/**
 * رنگ ریسک
 */
export function getRiskColor(risk: string): string {
  const colors: Record<string, string> = {
    critical: "var(--color-danger)",
    high: "var(--color-warning)",
    medium: "var(--color-info)",
    low: "var(--color-success)",
  };
  return colors[risk] ?? "var(--color-muted)";
}

/**
 * محاسبه بلوغ بر اساس وزن و درصد اقدامات مرتبط
 */
export function calculateMaturityFromActions(
  actions: TransformationAction[]
): number {
  if (actions.length === 0) return 0;
  return calculateOverallProgress(actions);
}
