"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ListTodo,
  AlertTriangle,
  Ban,
  CheckCircle2,
  FileText,
  Link2,
  Calendar,
  User,
  X,
  Trash2,
  Plus,
  Edit2,
  Check,
} from "lucide-react";
import { processGaps } from "@/data/process-gaps";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getDisplayStatus, isBlocked, isOverdue, isMissingEvidence, formatPersianDate } from "@/lib/calculations";
import { useAppStore } from "@/lib/store";
import type { TransformationAction, ActionStatus, TransformationPhase } from "@/types";
import { cn } from "@/lib/utils";

const statusFilterOptions = [
  { id: "all", label: "همه وضعیت‌ها" },
  { id: "in-progress", label: "در حال انجام" },
  { id: "blocked", label: "مسدود شده" },
  { id: "overdue", label: "عقب‌افتاده" },
  { id: "done", label: "تکمیل شده" },
];

export default function ActionsPage() {
  const { actions, updateAction, deleteAction, adminMode, roles } = useAppStore();
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedPhase, setSelectedPhase] = useState<number | "all">("all");
  const [selectedAction, setSelectedAction] = useState<TransformationAction | null>(null);

  // Edit Mode state inside drawer
  const [editingTitle, setEditingTitle] = useState("");
  const [editingProgress, setEditingProgress] = useState(0);
  const [editingStatus, setEditingStatus] = useState<ActionStatus>("not-started");
  const [editingBlocker, setEditingBlocker] = useState("");
  const [editingNextAction, setEditingNextAction] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);

  const filteredActions = actions.filter((action) => {
    const dispStatus = getDisplayStatus(action);
    if (selectedStatus !== "all") {
      if (selectedStatus === "overdue" && dispStatus !== "overdue") return false;
      if (selectedStatus !== "overdue" && action.status !== selectedStatus) return false;
    }
    if (selectedPhase !== "all" && action.phase !== selectedPhase) return false;
    return true;
  });

  const blockedCount = actions.filter(isBlocked).length;
  const overdueCount = actions.filter(isOverdue).length;

  const openDrawer = (act: TransformationAction) => {
    setSelectedAction(act);
    setEditingTitle(act.title);
    setEditingProgress(act.progress);
    setEditingStatus(act.status);
    setEditingBlocker(act.blocker || "");
    setEditingNextAction(act.nextAction || "");
    setSavedNotice(false);
  };

  const handleSaveDrawer = () => {
    if (!selectedAction || !adminMode) return;
    updateAction(selectedAction.id, {
      title: editingTitle,
      progress: Number(editingProgress),
      status: editingStatus,
      blocker: editingBlocker.trim() || undefined,
      nextAction: editingNextAction.trim() || undefined,
    });
    setSelectedAction({
      ...selectedAction,
      title: editingTitle,
      progress: Number(editingProgress),
      status: editingStatus,
      blocker: editingBlocker.trim() || undefined,
      nextAction: editingNextAction.trim() || undefined,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("آیا از حذف این اقدام اطمینان دارید؟")) {
      deleteAction(id);
      if (selectedAction?.id === id) {
        setSelectedAction(null);
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-surface-900 dark:text-surface-100 flex items-center gap-2">
            <ListTodo className="w-6 h-6 text-brand-600" />
            فهرست اقدامات تحول سازمانی ({actions.length})
          </h1>
          <p className="text-sm text-surface-600 dark:text-surface-300 mt-1">
            پیگیری اقدامات اصلاحی، مسئولین، موعدها، موانع و شواهد اجرا
          </p>
        </div>

        {/* Status Callouts */}
        <div className="flex items-center gap-2">
          {blockedCount > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-bold">
              <Ban className="w-4 h-4" />
              <span>{blockedCount} اقدام مسدود</span>
            </div>
          )}
          {overdueCount > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>{overdueCount} اقدام عقب‌افتاده</span>
            </div>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 p-3 bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 shadow-xs">
        <div className="flex flex-wrap gap-1">
          {statusFilterOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setSelectedStatus(opt.id)}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold transition-colors",
                selectedStatus === opt.id
                  ? "bg-brand-600 text-white shadow-xs"
                  : "bg-surface-100 dark:bg-surface-700 text-surface-700 dark:text-surface-200 hover:bg-surface-200 dark:hover:bg-surface-600"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="h-4 w-px bg-surface-200 dark:bg-surface-700 mx-2 hidden sm:block" />

        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => setSelectedPhase("all")}
            className={cn(
              "px-3 py-1.5 rounded-xl text-xs font-bold transition-colors",
              selectedPhase === "all"
                ? "bg-surface-900 text-white dark:bg-surface-100 dark:text-surface-900 shadow-xs"
                : "bg-surface-100 dark:bg-surface-700 text-surface-700 dark:text-surface-200 hover:bg-surface-200 dark:hover:bg-surface-600"
            )}
          >
            همه فازها
          </button>
          {[0, 1, 2, 3].map((ph) => (
            <button
              key={ph}
              onClick={() => setSelectedPhase(ph)}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold transition-colors",
                selectedPhase === ph
                  ? "bg-surface-900 text-white dark:bg-surface-100 dark:text-surface-900 shadow-xs"
                  : "bg-surface-100 dark:bg-surface-700 text-surface-700 dark:text-surface-200 hover:bg-surface-200 dark:hover:bg-surface-600"
              )}
            >
              فاز {ph}
            </button>
          ))}
        </div>
      </div>

      {/* Action Cards / List */}
      <div className="space-y-3">
        {filteredActions.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700">
            <p className="text-sm text-surface-500 font-medium">موردی با این فیلترها یافت نشد.</p>
          </div>
        ) : (
          filteredActions.map((action) => {
            const ownerRole = roles.find((r) => r.id === action.ownerRoleId);
            const dispStatus = getDisplayStatus(action);
            const gap = processGaps.find((g) => g.id === action.gapId);

            return (
              <motion.div
                key={action.id}
                layout
                onClick={() => openDrawer(action)}
                className={cn(
                  "bg-white dark:bg-surface-800 rounded-2xl border p-4 cursor-pointer hover:shadow-md transition-all group",
                  dispStatus === "overdue"
                    ? "border-red-300 dark:border-red-900/60 bg-red-50/20"
                    : action.status === "blocked"
                    ? "border-red-200 dark:border-red-900/40 bg-red-50/10"
                    : "border-surface-200 dark:border-surface-700"
                )}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono font-bold text-surface-400">
                        {action.id}
                      </span>
                      <span className="text-xs px-2.5 py-0.5 rounded-lg bg-surface-100 dark:bg-surface-700 text-surface-700 dark:text-surface-300 font-bold">
                        فاز {action.phase}
                      </span>
                      <StatusBadge status={dispStatus} />
                      {isMissingEvidence(action) && (
                        <span className="text-[11px] text-amber-600 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-lg border border-amber-200 dark:border-amber-800 font-medium">
                          فاقد شاهد
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-surface-900 dark:text-surface-100 group-hover:text-brand-600 transition-colors">
                      {action.title}
                    </h3>

                    {gap && (
                      <p className="text-xs text-surface-600 dark:text-surface-300 line-clamp-1">
                        شکاف مرتبط: {gap.currentProblem}
                      </p>
                    )}

                    {action.blocker && (
                      <div className="flex items-center gap-1.5 text-xs text-red-600 font-bold">
                        <Ban className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>مانع: {action.blocker}</span>
                      </div>
                    )}
                  </div>

                  {/* Meta / Progress & Actions */}
                  <div className="flex sm:flex-col items-end justify-between sm:justify-center gap-2 min-w-[140px]">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 text-xs text-surface-600 dark:text-surface-300 font-medium">
                        <User className="w-3.5 h-3.5 text-brand-600" />
                        <span>{ownerRole?.title || "نامشخص"}</span>
                      </div>

                      {adminMode && (
                        <button
                          onClick={(e) => handleDelete(action.id, e)}
                          className="p-1 text-surface-400 hover:text-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
                          title="حذف اقدام"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {action.dueDate && (
                      <div className="flex items-center gap-1 text-xs text-surface-600 dark:text-surface-300">
                        <Calendar className="w-3 h-3" />
                        <span>{formatPersianDate(action.dueDate)}</span>
                      </div>
                    )}

                    <div className="w-full max-w-[120px] flex items-center gap-2 mt-1">
                      <div className="flex-1 h-2 bg-surface-100 dark:bg-surface-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-brand-500 rounded-full transition-all duration-300"
                          style={{ width: `${action.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-black text-surface-700 dark:text-surface-300">
                        {action.progress}%
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Action Details & Edit Drawer */}
      <AnimatePresence>
        {selectedAction && (
          <>
            <div
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setSelectedAction(null)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-full max-w-lg bg-white dark:bg-surface-800 shadow-2xl z-50 overflow-y-auto border-r border-surface-200 dark:border-surface-700 p-6 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-surface-200 dark:border-surface-700 pb-4">
                <div>
                  <span className="text-xs font-mono text-surface-400">
                    {selectedAction.id} — فاز {selectedAction.phase}
                  </span>
                  <h2 className="text-base font-bold text-surface-900 dark:text-surface-100 mt-1">
                    جزئیات و ویرایش اقدام
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedAction(null)}
                  className="p-1.5 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                {savedNotice && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-green-50 dark:bg-green-950/60 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 font-bold">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>تغییرات با موفقیت ذخیره شد.</span>
                  </div>
                )}

                {!adminMode && (
                  <div className="p-3 rounded-xl bg-surface-100 dark:bg-surface-900/60 border border-surface-200 dark:border-surface-700 text-surface-500 font-medium">
                    حالت فقط‌خواندنی فعال است. برای ویرایش، با نقش مدیر و حالت ادمین وارد شوید.
                  </div>
                )}

                <div>
                  <label className="block font-bold mb-1">عنوان اقدام</label>
                  <input
                    type="text"
                    disabled={!adminMode}
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60 font-bold text-sm disabled:opacity-70"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">وضعیت کنونی</label>
                    <select
                      disabled={!adminMode}
                      value={editingStatus}
                      onChange={(e) => setEditingStatus(e.target.value as ActionStatus)}
                      className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60 font-medium disabled:opacity-70"
                    >
                      <option value="not-started">شروع نشده</option>
                      <option value="in-progress">در حال انجام</option>
                      <option value="blocked">مسدود شده</option>
                      <option value="in-review">در حال بررسی</option>
                      <option value="done">انجام شده</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold mb-1">درصد پیشرفت: {editingProgress}٪</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      disabled={!adminMode}
                      value={editingProgress}
                      onChange={(e) => setEditingProgress(Number(e.target.value))}
                      className="w-full mt-2 accent-brand-500 disabled:opacity-60"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold mb-1">مانع یا چالش (Blocker)</label>
                  <input
                    type="text"
                    disabled={!adminMode}
                    placeholder="در صورت وجود مانع وارد کنید"
                    value={editingBlocker}
                    onChange={(e) => setEditingBlocker(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60 text-red-600 disabled:opacity-70"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">اقدام بعدی (Next Action)</label>
                  <input
                    type="text"
                    disabled={!adminMode}
                    placeholder="اقدام بعدی برای پیشبرد کار"
                    value={editingNextAction}
                    onChange={(e) => setEditingNextAction(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/60 disabled:opacity-70"
                  />
                </div>

                {adminMode && (
                  <div className="pt-3 flex items-center justify-between border-t border-surface-200 dark:border-surface-700">
                    <button
                      type="button"
                      onClick={handleSaveDrawer}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 shadow-sm"
                    >
                      <Check className="w-4 h-4" />
                      <span>ذخیره تغییرات</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleDelete(selectedAction.id, e)}
                      className="flex items-center gap-1 text-red-600 hover:text-red-700 font-bold px-3 py-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/40"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>حذف اقدام</span>
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
