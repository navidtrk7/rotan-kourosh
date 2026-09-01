"use client";

import { useState } from "react";
import { Table2, ShieldAlert, Sparkles } from "lucide-react";
import { roles } from "@/data/roles";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import type { RaciValue } from "@/types";

const categories = [
  "همه دسته‌ها",
  "فروش، عضویت و تجربه عضو",
  "خدمات تمرینی و کیفیت فنی",
  "عملیات، ایمنی و پشتیبانی",
];

const roleCodes = roles.map((r) => r.code);

const raciLabels: Record<string, string> = {
  A: "A — پاسخگوی نهایی (Accountable)",
  R: "R — مجری مستقیم (Responsible)",
  C: "C — مشاور و همکار (Consulted)",
  I: "I — مطلع و آگاه (Informed)",
};

const raciCycle: (RaciValue)[] = ["A", "R", "C", "I", null];

export default function RaciPage() {
  const { raciEntries, updateRaciCell, adminMode } = useAppStore();
  const [activeCategory, setActiveCategory] = useState("همه دسته‌ها");
  const [highlightRole, setHighlightRole] = useState<string | null>(null);

  const filtered = activeCategory === "همه دسته‌ها"
    ? raciEntries
    : raciEntries.filter((e) => e.category === activeCategory);

  const handleCellClick = (processId: string, roleCode: string, currentValue: RaciValue) => {
    if (!adminMode) return;
    const currentIndex = raciCycle.indexOf(currentValue || null);
    const nextValue = raciCycle[(currentIndex + 1) % raciCycle.length];
    updateRaciCell(processId, roleCode, nextValue);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-surface-900 dark:text-surface-100 flex items-center gap-2">
            <Table2 className="w-6 h-6 text-brand-600" />
            ماتریس مسئولیت‌ها (RACI Matrix) — {raciEntries.length} فرآیند
          </h1>
          <p className="text-sm text-surface-500 mt-1">
            اصل طلایی: در هر فرآیند دقیقاً <span className="font-bold text-brand-600">یک پاسخگوی نهایی (A)</span> وجود دارد تا از سردرگمی جلوگیری شود.
          </p>
        </div>

        {adminMode && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            <span>حالت ادمین: با کلیک روی هر خانه، مقدار RACI تغییر می‌کند</span>
          </div>
        )}
      </div>

      {/* Categories Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-3.5 py-2 rounded-xl text-xs font-bold transition-all",
              activeCategory === cat
                ? "bg-brand-600 text-white shadow-xs"
                : "bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Role highlight bar */}
      <div className="flex items-center gap-2 flex-wrap bg-white dark:bg-surface-800 p-3 rounded-2xl border border-surface-200 dark:border-surface-700 text-xs shadow-xs">
        <span className="text-surface-500 font-bold">تمرکز روی نقش:</span>
        <button
          onClick={() => setHighlightRole(null)}
          className={cn(
            "px-2.5 py-1 rounded-lg transition-colors font-bold",
            !highlightRole
              ? "bg-surface-900 text-white dark:bg-surface-100 dark:text-surface-900"
              : "bg-surface-100 dark:bg-surface-700 text-surface-600"
          )}
        >
          همه نقش‌ها
        </button>
        {roleCodes.map((code) => (
          <button
            key={code}
            onClick={() => setHighlightRole(code === highlightRole ? null : code)}
            className={cn(
              "px-2.5 py-1 rounded-lg transition-colors font-bold",
              highlightRole === code
                ? "bg-brand-600 text-white shadow-xs"
                : "bg-surface-100 dark:bg-surface-700 text-surface-600 hover:bg-surface-200"
            )}
          >
            {code}
          </button>
        ))}
      </div>

      {/* Desktop RACI Table */}
      <div className="hidden md:block bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 overflow-auto shadow-xs">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-750">
              <th className="text-right px-4 py-3.5 text-surface-700 dark:text-surface-300 font-bold sticky right-0 bg-surface-50 dark:bg-surface-750 z-10 min-w-[240px]">
                فرآیند و فعالیت عملیاتی
              </th>
              {roleCodes.map((code) => (
                <th
                  key={code}
                  className={cn(
                    "px-2 py-3.5 text-center text-surface-700 dark:text-surface-300 font-bold min-w-[50px] transition-opacity duration-300",
                    highlightRole && highlightRole !== code && "opacity-20"
                  )}
                >
                  <span className="font-mono">{code}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry) => (
              <tr
                key={entry.processId}
                className="border-b border-surface-100 dark:border-surface-700/60 hover:bg-surface-50/60 dark:hover:bg-surface-750/40 transition-colors"
              >
                <td className="text-right px-4 py-3 font-semibold text-surface-800 dark:text-surface-200 sticky right-0 bg-white dark:bg-surface-800 z-10">
                  <span className="text-[10px] font-mono text-surface-400 ml-1.5">
                    {entry.processId}
                  </span>
                  {entry.processName}
                </td>
                {roleCodes.map((code) => {
                  const value = entry.assignments[code];
                  return (
                    <td
                      key={code}
                      onClick={() => handleCellClick(entry.processId, code, value)}
                      className={cn(
                        "px-2 py-3 text-center transition-all",
                        adminMode ? "cursor-pointer hover:bg-brand-50/50 dark:hover:bg-brand-950/30" : "",
                        highlightRole && highlightRole !== code && "opacity-20"
                      )}
                    >
                      {value ? (
                        <span
                          className={cn(
                            "inline-flex w-7 h-7 rounded-xl items-center justify-center text-xs font-black shadow-2xs select-none",
                            `raci-${value}`
                          )}
                          title={`${raciLabels[value]} — ${roles.find((r) => r.code === code)?.title}`}
                        >
                          {value}
                        </span>
                      ) : (
                        <span className="text-surface-200 dark:text-surface-700">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile RACI Accordion */}
      <div className="md:hidden space-y-3">
        {filtered.map((entry) => (
          <details
            key={entry.processId}
            className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 overflow-hidden group shadow-xs"
          >
            <summary className="px-4 py-3.5 cursor-pointer text-xs font-bold text-surface-800 dark:text-surface-200 list-none flex items-center justify-between">
              <span>
                <span className="text-[10px] font-mono text-surface-400 ml-1">
                  {entry.processId}
                </span>
                {entry.processName}
              </span>
              <span className="text-surface-400 group-open:rotate-180 transition-transform">▾</span>
            </summary>
            <div className="px-4 pb-4 space-y-2 border-t border-surface-100 dark:border-surface-700 pt-3">
              {roleCodes
                .filter((code) => entry.assignments[code])
                .map((code) => (
                  <div key={code} className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-surface-700 dark:text-surface-300 font-medium">
                      {roles.find((r) => r.code === code)?.title} ({code})
                    </span>
                    <span
                      className={cn(
                        "w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold",
                        `raci-${entry.assignments[code]}`
                      )}
                    >
                      {entry.assignments[code]}
                    </span>
                  </div>
                ))}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
