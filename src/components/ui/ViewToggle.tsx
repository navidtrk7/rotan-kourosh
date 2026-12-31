"use client";

import { useAppStore } from "@/lib/store";
import type { ViewMode } from "@/types";
import { cn } from "@/lib/utils";

const views: { value: ViewMode; label: string }[] = [
  { value: "as-is", label: "وضعیت موجود" },
  { value: "to-be", label: "وضعیت هدف" },
  { value: "compare", label: "مقایسه" },
];

export default function ViewToggle({ className }: { className?: string }) {
  const { viewMode, setViewMode } = useAppStore();

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 bg-surface-100 dark:bg-surface-700 rounded-lg p-1",
        className
      )}
      role="tablist"
      aria-label="انتخاب نمای وضعیت"
    >
      {views.map((v) => (
        <button
          key={v.value}
          role="tab"
          aria-selected={viewMode === v.value}
          onClick={() => setViewMode(v.value)}
          className={cn(
            "px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200",
            viewMode === v.value
              ? "bg-white dark:bg-surface-800 text-brand-700 dark:text-brand-300 shadow-sm"
              : "text-surface-600 dark:text-surface-300 hover:text-surface-900 dark:hover:text-white"
          )}
        >
          {v.label}
        </button>
      ))}
    </div>
  );
}
