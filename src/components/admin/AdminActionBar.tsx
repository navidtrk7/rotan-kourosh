"use client";

import { useEffect, useState } from "react";
import { Plus, RotateCcw, Edit3, X } from "lucide-react";
import { useAppStore } from "@/lib/store";
import type { TransformationAction, Workflow, ChecklistItem, RiskLevel, ActionStatus, TransformationPhase, StepType } from "@/types";
import { cn } from "@/lib/utils";

function getDefaultDueDateIso(daysAhead = 30): string {
  const d = new Date(Date.now() + daysAhead * 86_400_000);
  return d.toISOString().slice(0, 10);
}

function getNextPrefixedId(ids: string[], prefix: string, padLength: number, fallbackStart: number): string {
  const regex = new RegExp(`^${prefix}(\\d+)$`, "i");
  const maxNum = ids.reduce((max, id) => {
    const match = regex.exec(id);
    if (!match) return max;
    const num = Number(match[1]);
    return Number.isFinite(num) ? Math.max(max, num) : max;
  }, fallbackStart - 1);
  return `${prefix}${String(maxNum + 1).padStart(padLength, "0")}`;
}

export default function AdminActionBar() {
  const {
    persona,
    adminMode,
    toggleAdminMode,
    resetToDefaults,
    addAction,
    addWorkflow,
    addChecklistItem,
    roles,
    workflows,
    actions,
    checklists,
  } = useAppStore();

  const [modalType, setModalType] = useState<"action" | "workflow" | "checklist" | null>(null);

  // New Action Form State
  const [actionTitle, setActionTitle] = useState("");
  const [actionOwner, setActionOwner] = useState(roles[0]?.id || "role-em");
  const [actionPhase, setActionPhase] = useState<TransformationPhase>(1);
  const [actionStatus, setActionStatus] = useState<ActionStatus>("not-started");
  const [actionWeight] = useState(5);
  const [actionDueDate, setActionDueDate] = useState(() => getDefaultDueDateIso(30));
  const [actionBlocker, setActionBlocker] = useState("");

  // New Workflow Form State
  const [wfId, setWfId] = useState(() => getNextPrefixedId(workflows.map((w) => w.id), "OW-", 2, 25));
  const [wfTitle, setWfTitle] = useState("");
  const [wfCategory, setWfCategory] = useState<Workflow["category"]>("member-revenue");
  const [wfOwner, setWfOwner] = useState(roles[0]?.id || "role-ms");
  const [wfPurpose, setWfPurpose] = useState("");
  const [wfTrigger] = useState("");
  const [wfOutput] = useState("");
  const [wfRisk] = useState<RiskLevel>("medium");

  // New Checklist Form State
  const [clLabel, setClLabel] = useState("");
  const [clCriterion, setClCriterion] = useState("");
  const [clSection, setClSection] = useState<ChecklistItem["section"]>("opening");
  const [clArea] = useState("سالن عمومی");
  const [clRisk, setClRisk] = useState<RiskLevel>("medium");

  useEffect(() => {
    if (!modalType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalType(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalType]);

  if (persona === "employee") {
    return null;
  }

  const openModal = (type: "action" | "workflow" | "checklist") => {
    if (type === "workflow") {
      setWfId(getNextPrefixedId(workflows.map((w) => w.id), "OW-", 2, 25));
    } else if (type === "action") {
      setActionDueDate(getDefaultDueDateIso(30));
    }
    setModalType(type);
  };

  const handleCreateAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actionTitle.trim()) return;

    const newAct: TransformationAction = {
      id: getNextPrefixedId(actions.map((a) => a.id), "ACT-", 3, 1),
      title: actionTitle.trim(),
      gapId: "GAP-NEW",
      ownerRoleId: actionOwner,
      contributorRoleIds: [],
      phase: actionPhase,
      status: actionStatus,
      weight: Number(actionWeight),
      progress: actionStatus === "done" ? 100 : actionStatus === "in-progress" ? 50 : 0,
      dueDate: actionDueDate || getDefaultDueDateIso(30),
      blocker: actionBlocker.trim() || undefined,
      evidence: [],
    };

    addAction(newAct);
    setActionTitle("");
    setActionBlocker("");
    setModalType(null);
  };

  const handleCreateWorkflow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wfTitle.trim()) return;

    const normalizedId = wfId.trim().toUpperCase() || getNextPrefixedId(workflows.map((w) => w.id), "OW-", 2, 25);
    const uniqueId = workflows.some((w) => w.id.toUpperCase() === normalizedId)
      ? getNextPrefixedId(workflows.map((w) => w.id), "OW-", 2, 25)
      : normalizedId;

    const newWf: Workflow = {
      id: uniqueId,
      title: wfTitle.trim(),
      category: wfCategory,
      ownerRoleId: wfOwner,
      purpose: wfPurpose.trim() || "فرایند جدید",
      trigger: wfTrigger || "درخواست",
      finalOutput: wfOutput || "خروجی مصوب",
      riskLevel: wfRisk,
      maturityScore: 40,
      steps: [
        {
          id: `${uniqueId}-S1`,
          order: 0,
          title: "آغاز فرایند",
          ownerRoleId: wfOwner,
          input: wfTrigger || "ورودی اولیه",
          output: "پردازش",
          type: "start" as StepType,
          nextStepIds: [`${uniqueId}-S2`],
        },
        {
          id: `${uniqueId}-S2`,
          order: 1,
          title: "اجرای اقدام اصلی",
          ownerRoleId: wfOwner,
          input: "داده‌های مرحله اول",
          output: wfOutput || "نتیجه نهایی",
          type: "task" as StepType,
          nextStepIds: [],
        },
      ],
    };

    addWorkflow(newWf);
    setWfTitle("");
    setWfPurpose("");
    setModalType(null);
  };

  const handleCreateChecklist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clLabel.trim()) return;

    const newCl: ChecklistItem = {
      id: getNextPrefixedId(checklists.map((c) => c.id), "CL-CUST-", 4, 1),
      section: clSection,
      label: clLabel.trim(),
      criterion: clCriterion.trim() || "مطابق استاندارد",
      area: clArea,
      riskLevel: clRisk,
      responsibleRole: "role-om",
      approverRole: "role-em",
      completed: false,
    };

    addChecklistItem(newCl);
    setClLabel("");
    setClCriterion("");
    setModalType(null);
  };

  return (
    <>
      {/* Floating / Sticky Admin Quick Bar */}
      <div className="fixed bottom-4 left-4 right-4 sm:right-auto z-40 flex flex-wrap items-center gap-2 bg-surface-900/90 text-white backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-xl border border-surface-700 max-w-full">
        <button
          type="button"
          onClick={toggleAdminMode}
          className={cn(
            "flex items-center gap-1.5 text-xs font-bold px-2.5 py-1.5 rounded-xl transition-all",
            adminMode
              ? "bg-brand-500 text-white shadow-sm"
              : "bg-surface-800 text-surface-400 hover:text-white"
          )}
          title="تغییر حالت ویرایش زنده توسط ادمین"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>حالت ادمین: {adminMode ? "فعال" : "غیرفعال"}</span>
        </button>

        {adminMode && (
          <div className="flex flex-wrap items-center gap-1.5 border-r border-surface-700 pr-2 mr-1">
            <button
              type="button"
              onClick={() => openModal("action")}
              className="flex items-center gap-1 text-xs bg-brand-600/80 hover:bg-brand-600 px-2.5 py-1.5 rounded-lg transition-colors font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>اقدام جدید</span>
            </button>

            <button
              type="button"
              onClick={() => openModal("workflow")}
              className="flex items-center gap-1 text-xs bg-blue-600/80 hover:bg-blue-600 px-2.5 py-1.5 rounded-lg transition-colors font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>ورکفلو جدید</span>
            </button>

            <button
              type="button"
              onClick={() => openModal("checklist")}
              className="flex items-center gap-1 text-xs bg-purple-600/80 hover:bg-purple-600 px-2.5 py-1.5 rounded-lg transition-colors font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>چکلیست جدید</span>
            </button>

            {persona === "executive" && (
              <button
                type="button"
                onClick={() => {
                  if (confirm("آیا مایل به بازنشانی اطلاعات به داده‌های اولیه پیش‌فرض هستید؟")) {
                    resetToDefaults();
                  }
                }}
                className="p-1.5 text-surface-400 hover:text-amber-400 rounded-lg hover:bg-surface-800 transition-colors"
                title="بازنشانی داده‌ها به پیش‌فرض"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Action (Task) Modal */}
      {modalType === "action" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setModalType(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="تعریف اقدام جدید تحول"
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-surface-800 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-surface-200 dark:border-surface-700 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-surface-200 dark:border-surface-700 pb-3">
              <h3 className="font-bold text-base text-surface-900 dark:text-surface-100 flex items-center gap-2">
                <Plus className="w-4 h-4 text-brand-600" />
                تعریف اقدام (Task) جدید تحول
              </h3>
              <button onClick={() => setModalType(null)} className="p-1 hover:bg-surface-100 dark:hover:bg-surface-700 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateAction} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold mb-1">عنوان اقدام / تسک *</label>
                <input
                  type="text"
                  required
                  placeholder="مثلاً: تدوین فرم دیجیتال آنبوردینگ اعضا"
                  value={actionTitle}
                  onChange={(e) => setActionTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60 focus:ring-2 focus:ring-brand-500 outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">مسئول پیگیری (Owner)</label>
                  <select
                    value={actionOwner}
                    onChange={(e) => setActionOwner(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                  >
                    {roles.map((r) => (
                      <option key={r.id} value={r.id}>{r.title} ({r.code})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">فاز تحول</label>
                  <select
                    value={actionPhase}
                    onChange={(e) => setActionPhase(Number(e.target.value) as TransformationPhase)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                  >
                    <option value={0}>فاز ۰: مستندسازی</option>
                    <option value={1}>فاز ۱: استانداردسازی</option>
                    <option value={2}>فاز ۲: دیجیتال‌سازی</option>
                    <option value={3}>فاز ۳: اتوماسیون</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">وضعیت اولیه</label>
                  <select
                    value={actionStatus}
                    onChange={(e) => setActionStatus(e.target.value as ActionStatus)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                  >
                    <option value="not-started">شروع نشده</option>
                    <option value="in-progress">در حال انجام</option>
                    <option value="blocked">مسدود شده</option>
                    <option value="in-review">در حال بررسی</option>
                    <option value="done">انجام شده</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">موعد تحویل</label>
                  <input
                    type="date"
                    value={actionDueDate}
                    onChange={(e) => setActionDueDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">مانع یا چالش (اختیاری)</label>
                <input
                  type="text"
                  placeholder="مثال: منتظر انتخاب نرم‌افزار CRM"
                  value={actionBlocker}
                  onChange={(e) => setActionBlocker(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-surface-200 dark:border-surface-700">
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  className="px-4 py-2 rounded-xl bg-surface-100 dark:bg-surface-700 font-medium hover:bg-surface-200"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 shadow-sm"
                >
                  افزودن اقدام
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Workflow Modal */}
      {modalType === "workflow" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setModalType(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="تعریف ورکفلو عملیاتی جدید"
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-surface-800 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-surface-200 dark:border-surface-700 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-surface-200 dark:border-surface-700 pb-3">
              <h3 className="font-bold text-base text-surface-900 dark:text-surface-100 flex items-center gap-2">
                <Plus className="w-4 h-4 text-blue-600" />
                تعریف ورکفلو عملیاتی جدید
              </h3>
              <button onClick={() => setModalType(null)} className="p-1 hover:bg-surface-100 dark:hover:bg-surface-700 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateWorkflow} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold mb-1">کد روند *</label>
                  <input
                    type="text"
                    required
                    value={wfId}
                    onChange={(e) => setWfId(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60 font-mono text-center"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block font-semibold mb-1">عنوان ورکفلو *</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: ریکاوری و ماساژ اعضا"
                    value={wfTitle}
                    onChange={(e) => setWfTitle(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">دسته‌بندی</label>
                  <select
                    value={wfCategory}
                    onChange={(e) => setWfCategory(e.target.value as Workflow["category"])}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                  >
                    <option value="member-revenue">جریان عضو و درآمد</option>
                    <option value="daily-ops">عملیات روزانه</option>
                    <option value="support-control">پشتیبانی و کنترل</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">مالک نهایی (Accountable)</label>
                  <select
                    value={wfOwner}
                    onChange={(e) => setWfOwner(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                  >
                    {roles.map((r) => (
                      <option key={r.id} value={r.id}>{r.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">هدف روند</label>
                <input
                  type="text"
                  placeholder="هدف اصلی ایجاد این گردش‌کار"
                  value={wfPurpose}
                  onChange={(e) => setWfPurpose(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-surface-200 dark:border-surface-700">
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  className="px-4 py-2 rounded-xl bg-surface-100 dark:bg-surface-700 font-medium hover:bg-surface-200"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-sm"
                >
                  ایجاد ورکفلو
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Checklist Modal */}
      {modalType === "checklist" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setModalType(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="افزودن آیتم بازرسی"
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-surface-800 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-surface-200 dark:border-surface-700 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-surface-200 dark:border-surface-700 pb-3">
              <h3 className="font-bold text-base text-surface-900 dark:text-surface-100 flex items-center gap-2">
                <Plus className="w-4 h-4 text-purple-600" />
                افزودن آیتم بازرسی / چکلیست
              </h3>
              <button onClick={() => setModalType(null)} className="p-1 hover:bg-surface-100 dark:hover:bg-surface-700 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateChecklist} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold mb-1">عنوان بازرسی *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: بازرسی سالم بودن روکش پد نیمکت‌های شیبدار"
                  value={clLabel}
                  onChange={(e) => setClLabel(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">بخش زمانی</label>
                  <select
                    value={clSection}
                    onChange={(e) => setClSection(e.target.value as ChecklistItem["section"])}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                  >
                    <option value="opening">بازگشایی</option>
                    <option value="during-shift">حین شیفت</option>
                    <option value="closing">بستن مجموعه</option>
                    <option value="weekly">ممیزی هفتگی</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">سطح ریسک</label>
                  <select
                    value={clRisk}
                    onChange={(e) => setClRisk(e.target.value as RiskLevel)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                  >
                    <option value="critical">بحرانی (خطر مستقیم)</option>
                    <option value="high">بالا</option>
                    <option value="medium">متوسط</option>
                    <option value="low">پایین</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">معیار قبولی / استاندارد</label>
                <input
                  type="text"
                  placeholder="بدون پارگی و ضدعفونی‌شده"
                  value={clCriterion}
                  onChange={(e) => setClCriterion(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-surface-200 dark:border-surface-700">
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  className="px-4 py-2 rounded-xl bg-surface-100 dark:bg-surface-700 font-medium hover:bg-surface-200"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 shadow-sm"
                >
                  افزودن به چکلیست
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
