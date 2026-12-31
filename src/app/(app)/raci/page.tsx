"use client";

import { useState } from "react";
import { Table2, ShieldAlert, Sparkles } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { validateRaciAccountable } from "@/lib/calculations";
import { cn } from "@/lib/utils";
import type { RaciValue } from "@/types";

const categories = [
  "همه دسته‌ها",
  "فروش، عضویت و تجربه عضو",
  "خدمات تمرینی و کیفیت فنی",
  "عملیات، ایمنی و پشتیبانی",
];

const raciLabels: Record<string, string> = {
  A: "A — پاسخگوی نهایی (Accountable)",
  "A/R": "A/R — پاسخگوی نهایی و مجری مستقیم",
  R: "R — مجری مستقیم (Responsible)",
  C: "C — مشاور و همکار (Consulted)",
  I: "I — مطلع و آگاه (Informed)",
};

const raciCycle: RaciValue[] = ["A", "A/R", "R", "C", "I", null];

function getRaciBadgeClass(value: RaciValue): string {
  if (!value) return "";
  return value === "A/R" ? "raci-AR" : `raci-${value}`;
}

export default function RaciPage() {
  const { raciEntries, roles, updateRaciCell, adminMode } = useAppStore();
  const [activeCategory, setActiveCategory] = useState("همه دسته‌ها");
  const [highlightRole, setHighlightRole] = useState<string | null>(null);

  const roleCodes = roles.map((r) => r.code);

  const filtered = activeCategory === "همه دسته‌ها"
    ? raciEntries
    : raciEntries.filter((e) => e.category === activeCategory);

  const invalidCount = raciEntries.filter((e) => !validateRaciAccountable(e).valid).length;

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
          <p className="text-sm text-surface-600 dark:text-surface-300 mt-1">
            اصل طلایی: در هر فرآیند دقیقاً <span className="font-bold text-brand-700 dark:text-brand-400">یک پاسخگوی نهایی (A)</span> وجود دارد تا از سردرگمی جلوگیری شود.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {invalidCount > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-bold">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              <span>{invalidCount} فرآیند نیازمند اصلاح پاسخگوی نهایی (A)</span>
            </div>
          )}

          {adminMode && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-xs font-bold">
              <Sparkles className="w-4 h-4" />
              <span>حالت ادمین: با کلیک روی هر خانه، مقدار RACI تغییر می‌کند</span>
            </div>
          )}
        </div>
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
                : "bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-200 hover:bg-surface-200 dark:hover:bg-surface-700"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Role highlight bar */}
      <div className="flex items-center gap-2 flex-wrap bg-white dark:bg-surface-800 p-3 rounded-2xl border border-surface-200 dark:border-surface-700 text-xs shadow-xs">
        <span className="text-surface-600 dark:text-surface-300 font-bold">تمرکز روی نقش:</span>
        <button
          onClick={() => setHighlightRole(null)}
          className={cn(
            "px-2.5 py-1 rounded-lg transition-colors font-bold",
            !highlightRole
              ? "bg-surface-900 text-white dark:bg-surface-100 dark:text-surface-900"
              : "bg-surface-100 dark:bg-surface-700 text-surface-700 dark:text-surface-200 hover:bg-surface-200 dark:hover:bg-surface-600"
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
                : "bg-surface-100 dark:bg-surface-700 text-surface-700 dark:text-surface-200 hover:bg-surface-200 dark:hover:bg-surface-600"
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
            <tr className="border-b border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-800/80">
              <th className="text-right px-4 py-3.5 text-surface-700 dark:text-surface-300 font-bold sticky right-0 bg-surface-50 dark:bg-surface-800 z-10 min-w-[240px]">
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
            {filtered.map((entry) => {
              const validation = validateRaciAccountable(entry);
              return (
                <tr
                  key={entry.processId}
                  className={cn(
                    "border-b border-surface-100 dark:border-surface-700/60 hover:bg-surface-50/60 dark:hover:bg-surface-700/30 transition-colors",
                    !validation.valid && "bg-red-50/40 dark:bg-red-950/20"
                  )}
                >
                  <td className="text-right px-4 py-3 font-semibold text-surface-800 dark:text-surface-200 sticky right-0 bg-white dark:bg-surface-800 z-10">
                    <div className="flex items-center gap-1.5">
                      {!validation.valid && (
                        <span
                          title={
                            validation.accountableCount === 0
                              ? "این فرآیند فاقد پاسخگوی نهایی (A) است"
                              : `بیش از یک پاسخگوی نهایی (A): ${validation.accountableRoles.join("، ")}`
                          }
                          className="text-red-500 flex-shrink-0"
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                        </span>
                      )}
                      <span>
                        <span className="text-[10px] font-mono text-surface-400 ml-1.5">
                          {entry.processId}
                        </span>
                        {entry.processName}
                      </span>
                    </div>
                  </td>
                  {roleCodes.map((code) => {
                    const value = entry.assignments[code] ?? null;
                    const roleTitle = roles.find((r) => r.code === code)?.title ?? code;
                    return (
                      <td
                        key={code}
                        className={cn(
                          "px-2 py-2.5 text-center transition-all",
                          highlightRole && highlightRole !== code && "opacity-20"
                        )}
                      >
                        <button
                          type="button"
                          disabled={!adminMode}
                          onClick={() => handleCellClick(entry.processId, code, value)}
                          aria-label={`${entry.processName} — ${roleTitle}: ${value ?? "خالی"}`}
                          title={value ? `${raciLabels[value] ?? value} — ${roleTitle}` : `${roleTitle} — بدون نقش`}
                          className={cn(
                            "inline-flex min-w-7 h-7 px-1 rounded-xl items-center justify-center text-xs font-black select-none transition-all",
                            value ? cn("shadow-2xs", getRaciBadgeClass(value)) : "text-surface-300 dark:text-surface-600",
                            adminMode ? "cursor-pointer hover:ring-2 hover:ring-brand-400" : "cursor-default"
                          )}
                        >
                          {value ?? "—"}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile RACI Accordion */}
      <div className="md:hidden space-y-3">
        {filtered.map((entry) => {
          const validation = validateRaciAccountable(entry);
          const visibleCodes = adminMode
            ? roleCodes
            : roleCodes.filter((code) => entry.assignments[code]);

          return (
            <details
              key={entry.processId}
              className={cn(
                "bg-white dark:bg-surface-800 rounded-2xl border overflow-hidden group shadow-xs",
                !validation.valid
                  ? "border-red-300 dark:border-red-800"
                  : "border-surface-200 dark:border-surface-700"
              )}
            >
              <summary className="px-4 py-3.5 cursor-pointer text-xs font-bold text-surface-800 dark:text-surface-200 list-none flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  {!validation.valid && (
                    <ShieldAlert className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                  )}
                  <span className="text-[10px] font-mono text-surface-400 ml-1">
                    {entry.processId}
                  </span>
                  {entry.processName}
                </span>
                <span className="text-surface-400 group-open:rotate-180 transition-transform">▾</span>
              </summary>
              <div className="px-4 pb-4 space-y-2 border-t border-surface-100 dark:border-surface-700 pt-3">
                {visibleCodes.map((code) => {
                  const val = entry.assignments[code] ?? null;
                  return (
                    <div key={code} className="flex items-center justify-between gap-3 text-xs">
                      <span className="text-surface-700 dark:text-surface-300 font-medium">
                        {roles.find((r) => r.code === code)?.title} ({code})
                      </span>
                      <button
                        type="button"
                        disabled={!adminMode}
                        onClick={() => handleCellClick(entry.processId, code, val)}
                        className={cn(
                          "min-w-7 h-7 px-1.5 rounded-lg flex items-center justify-center text-xs font-bold transition-all",
                          val ? getRaciBadgeClass(val) : "bg-surface-100 dark:bg-surface-700 text-surface-400",
                          adminMode ? "cursor-pointer hover:ring-2 hover:ring-brand-400" : "cursor-default"
                        )}
                      >
                        {val ?? "—"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
