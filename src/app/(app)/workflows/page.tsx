"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { GitBranch, Plus, Trash2 } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { RiskBadge } from "@/components/ui/StatusBadge";

const categoryConfig = {
  "member-revenue": {
    label: "جریان‌های عضو و درآمد",
    color: "border-green-500",
    bgColor: "bg-green-50 dark:bg-green-950",
    dot: "bg-green-500",
  },
  "daily-ops": {
    label: "عملیات روزانه و شیفت",
    color: "border-blue-500",
    bgColor: "bg-blue-50 dark:bg-blue-950",
    dot: "bg-blue-500",
  },
  "support-control": {
    label: "پشتیبانی، مالی و کنترل",
    color: "border-amber-500",
    bgColor: "bg-amber-50 dark:bg-amber-950",
    dot: "bg-amber-500",
  },
};

export default function WorkflowsPage() {
  const { workflows, roles, deleteWorkflow, adminMode } = useAppStore();
  const [activeCategory, setActiveCategory] = useState<string | "all">("all");

  const filtered = activeCategory === "all"
    ? workflows
    : workflows.filter((w) => w.category === activeCategory);

  const grouped = Object.entries(categoryConfig).map(([key, config]) => ({
    key,
    ...config,
    workflows: filtered.filter((w) => w.category === key),
  }));

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm(`آیا از حذف ورکفلوی ${id} اطمینان دارید؟`)) {
      deleteWorkflow(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-surface-900 dark:text-surface-100 flex items-center gap-2">
            <GitBranch className="w-6 h-6 text-brand-600" />
            کاتالوگ ورکفلوهای عملیاتی باشگاه ({workflows.length} فرآیند)
          </h1>
          <p className="text-sm text-surface-500 mt-1">
            نقشه جامع زنجیره ارزش: از بازاریابی و فروش تا مربیگری، بهداشت و انضباط مالی
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCategory("all")}
          className={cn(
            "px-4 py-2 rounded-xl text-xs font-bold transition-all",
            activeCategory === "all"
              ? "bg-brand-600 text-white shadow-xs"
              : "bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200"
          )}
        >
          همه فرآیندها ({workflows.length})
        </button>
        {Object.entries(categoryConfig).map(([key, config]) => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5",
              activeCategory === key
                ? "bg-brand-600 text-white shadow-xs"
                : "bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200"
            )}
          >
            <span className={cn("w-2 h-2 rounded-full", config.dot)} />
            {config.label}
          </button>
        ))}
      </div>

      {/* Grouped Workflow Cards */}
      <div className="space-y-8">
        {grouped
          .filter((g) => g.workflows.length > 0)
          .map((group) => (
            <div key={group.key} className="space-y-4">
              <div className="flex items-center gap-2">
                <span className={cn("w-3 h-3 rounded-full", group.dot)} />
                <h2 className="text-base font-bold text-surface-800 dark:text-surface-200">
                  {group.label}
                </h2>
                <span className="text-xs text-surface-400">({group.workflows.length} روند)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.workflows.map((wf, i) => {
                  const owner = roles.find((r) => r.id === wf.ownerRoleId);
                  return (
                    <motion.div
                      key={wf.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.02 }}
                    >
                      <Link
                        href={`/workflows/${wf.id}`}
                        className={cn(
                          "block bg-white dark:bg-surface-800 rounded-2xl border-r-4 border border-surface-200 dark:border-surface-700 p-5 card-hover h-full shadow-2xs group relative",
                          group.color
                        )}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-mono font-bold text-brand-600 dark:text-brand-400">
                            {wf.id}
                          </span>
                          <div className="flex items-center gap-2">
                            <RiskBadge risk={wf.riskLevel} />
                            {adminMode && (
                              <button
                                onClick={(e) => handleDelete(wf.id, e)}
                                className="p-1 text-surface-300 hover:text-red-600 rounded-lg transition-colors"
                                title="حذف ورکفلو"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100 group-hover:text-brand-600 transition-colors mb-1.5">
                          {wf.title}
                        </h3>

                        <p className="text-xs text-surface-500 line-clamp-2 mb-4 leading-relaxed">
                          {wf.purpose}
                        </p>

                        <div className="flex items-center justify-between pt-3 border-t border-surface-100 dark:border-surface-700/60 text-[11px]">
                          <span className="text-surface-500 font-medium">
                            پاسخگو: {owner?.title || "نامشخص"}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-300 font-bold">
                            {wf.steps.length} مرحله
                          </span>
                        </div>

                        {/* Maturity progress */}
                        <div className="mt-3 flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-surface-100 dark:bg-surface-700 rounded-full overflow-hidden">
                            <div
                              className={cn(
                                "h-full rounded-full transition-all",
                                wf.maturityScore >= 70
                                  ? "bg-green-500"
                                  : wf.maturityScore >= 50
                                  ? "bg-blue-500"
                                  : "bg-amber-500"
                              )}
                              style={{ width: `${wf.maturityScore}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-bold text-surface-400">
                            {wf.maturityScore}%
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
