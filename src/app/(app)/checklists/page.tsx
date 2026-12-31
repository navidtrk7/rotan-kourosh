"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, AlertCircle, Trash2, Plus, ShieldCheck } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { RiskBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/utils";

const sectionLabels: Record<string, string> = {
  opening: "بازگشایی روزانه",
  "during-shift": "حین فعالیت شیفت",
  closing: "بستن و پایان روز",
  weekly: "ممیزی هفتگی",
};

export default function ChecklistsPage() {
  const { checklists, toggleChecklistItem, deleteChecklistItem, adminMode } = useAppStore();
  const [activeSection, setActiveSection] = useState<string>("opening");

  const sectionItems = checklists.filter((item) => item.section === activeSection);
  const completedCount = sectionItems.filter((item) => item.completed).length;
  const progress = sectionItems.length > 0 ? Math.round((completedCount / sectionItems.length) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-surface-900 dark:text-surface-100 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-brand-600" />
            چکلیست‌های عملیاتی و ممیزی بهداشت/ایمنی
          </h1>
          <p className="text-sm text-surface-600 dark:text-surface-300 mt-1">
            کنترل دقیق استانداردهای محیطی، بازرسی فنی تجهیزات و پیشگیری از حوادث
          </p>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-1.5 bg-surface-100 dark:bg-surface-800 rounded-2xl p-1.5 shadow-xs overflow-x-auto">
        {Object.entries(sectionLabels).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveSection(key)}
            className={cn(
              "px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex-1 whitespace-nowrap",
              activeSection === key
                ? "bg-white dark:bg-surface-700 text-brand-700 dark:text-brand-300 shadow-sm"
                : "text-surface-600 dark:text-surface-300 hover:text-surface-900 dark:hover:text-white"
            )}
          >
            {label} ({checklists.filter((i) => i.section === key).length})
          </button>
        ))}
      </div>

      {/* Progress Bar & Summary */}
      <div className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-5 space-y-3 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-surface-600 dark:text-surface-300 block">وضعیت تکمیل این بخش:</span>
            <span className="text-base font-black text-surface-900 dark:text-surface-100">
              {completedCount} از {sectionItems.length} آیتم تأیید شده
            </span>
          </div>
          <span className="text-xl font-black text-brand-600 dark:text-brand-400">
            {progress}٪
          </span>
        </div>
        <div className="h-2.5 bg-surface-100 dark:bg-surface-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-brand-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-2.5">
        {sectionItems.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700">
            <p className="text-xs text-surface-500">هیچ آیتمی در این بخش تعریف نشده است.</p>
          </div>
        ) : (
          sectionItems.map((item, i) => {
            const isDone = item.completed;
            const isCritical = item.riskLevel === "critical";

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                className={cn(
                  "flex items-center justify-between gap-3 bg-white dark:bg-surface-800 rounded-2xl border p-4 transition-all",
                  isDone
                    ? "border-green-200 dark:border-green-800/60 bg-green-50/30 dark:bg-green-950/20"
                    : isCritical
                    ? "border-red-200 dark:border-red-900/60 bg-red-50/10"
                    : "border-surface-200 dark:border-surface-700"
                )}
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={Boolean(isDone)}
                  onClick={() => toggleChecklistItem(item.id)}
                  className="flex items-start gap-3 flex-1 cursor-pointer select-none text-right focus:outline-none"
                >
                  <span
                    className={cn(
                      "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all mt-0.5 flex-shrink-0",
                      isDone
                        ? "bg-green-500 border-green-500 shadow-xs"
                        : "border-surface-300 dark:border-surface-600 hover:border-brand-500"
                    )}
                  >
                    {isDone && <Check className="w-4 h-4 text-white" />}
                  </span>

                  <span className="space-y-1 block">
                    <span className="flex items-center gap-2 flex-wrap">
                      {item.area && (
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-300 font-bold">
                          {item.area}
                        </span>
                      )}
                      <RiskBadge risk={item.riskLevel} />
                    </span>

                    <span
                      className={cn(
                        "block text-sm font-bold transition-colors",
                        isDone
                          ? "text-surface-400 line-through"
                          : "text-surface-800 dark:text-surface-100"
                      )}
                    >
                      {item.label}
                    </span>

                    {item.criterion && (
                      <span className="block text-xs text-surface-600 dark:text-surface-300">
                        معیار پذیرش: {item.criterion}
                      </span>
                    )}
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  {isCritical && !isDone && (
                    <AlertCircle className="w-4 h-4 text-red-500 pulse-critical flex-shrink-0" />
                  )}

                  {adminMode && (
                    <button
                      onClick={() => {
                        if (confirm("آیا مایل به حذف این آیتم بازرسی هستید؟")) {
                          deleteChecklistItem(item.id);
                        }
                      }}
                      className="p-1.5 text-surface-400 hover:text-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
                      title="حذف از چکلیست"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
