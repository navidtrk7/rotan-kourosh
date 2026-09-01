"use client";

import { motion } from "motion/react";
import { CheckCircle2, Clock, CircleDot, ArrowRight, TrendingUp } from "lucide-react";
import { actions } from "@/data/actions";
import { departments } from "@/data/departments";
import { getActionsByPhase, calculateOverallProgress } from "@/lib/calculations";
import { cn } from "@/lib/utils";

const phases = [
  {
    phase: 0 as const,
    title: "فاز صفر: مستندسازی اولیه و ساختار",
    description: "شناسایی و ثبت نقش‌ها، شرح وظایف و چارت سازمانی اولیه",
    badge: "تکمیل شده",
    badgeColor: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
  },
  {
    phase: 1 as const,
    title: "فاز یک: استانداردسازی و شفافیت",
    description: "استقرار ماتریس RACI، چکلیست‌های عملیاتی و فرم‌های استاندارد",
    badge: "در حال اجرا",
    badgeColor: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  },
  {
    phase: 2 as const,
    title: "فاز دو: دیجیتال‌سازی فرایندها",
    description: "پیاده‌سازی نرم‌افزارهای یکپارچه، ثبت ورود/خروج و مالی دیجیتال",
    badge: "برنامه‌ریزی‌شده",
    badgeColor: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  },
  {
    phase: 3 as const,
    title: "فاز سه: اتوماسیون و پایش زنده",
    description: "داشبورد مدیریتی برخط، هشدارهای خودکار و گزارش‌های تحلیلی هوشمند",
    badge: "آینده",
    badgeColor: "bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-300",
  },
];

const maturityDimensions = [
  { id: "roles", label: "نقش‌ها و وظایف" },
  { id: "process", label: "مستندات فرایندی" },
  { id: "control", label: "نقاط کنترل و RACI" },
  { id: "tool", label: "ابزار و دیجیتال" },
  { id: "kpi", label: "شاخص‌ها و پایش" },
];

export default function TransformationPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">
          نقشه راه گذار سازمانی
        </h1>
        <p className="text-sm text-surface-500 mt-1">
          مسیر تحول باشگاه کوروش از ساختار سنتی به عملیات مدرن، مستند و داده‌محور
        </p>
      </div>

      {/* Timeline Section */}
      <div className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-6 md:p-8">
        <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-6 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-brand-600" />
          تایم‌لاین فازهای تحول
        </h2>

        <div className="relative border-r-2 border-brand-200 dark:border-brand-900 mr-4 md:mr-8 space-y-8 pr-6">
          {phases.map((item, index) => {
            const phaseActions = getActionsByPhase(actions, item.phase);
            const phaseProgress = calculateOverallProgress(phaseActions);

            return (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative"
              >
                {/* Node marker */}
                <div className="absolute -right-[33px] top-1 w-6 h-6 rounded-full bg-white dark:bg-surface-800 border-4 border-brand-500 flex items-center justify-center shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-brand-600" />
                </div>

                <div className="bg-surface-50 dark:bg-surface-750/50 rounded-xl border border-surface-200/80 dark:border-surface-700/80 p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-surface-900 dark:text-surface-100">
                        {item.title}
                      </h3>
                      <span className={cn("text-xs px-2.5 py-0.5 rounded-full font-medium", item.badgeColor)}>
                        {item.badge}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-brand-600 dark:text-brand-400">
                      {phaseProgress}% پیشرفت فاز
                    </span>
                  </div>

                  <p className="text-sm text-surface-600 dark:text-surface-400">
                    {item.description}
                  </p>

                  <div className="pt-2">
                    <div className="h-2 w-full bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-500 rounded-full transition-all duration-500"
                        style={{ width: `${phaseProgress}%` }}
                      />
                    </div>
                  </div>

                  {phaseActions.length > 0 && (
                    <div className="pt-2 border-t border-surface-200 dark:border-surface-700">
                      <p className="text-xs font-semibold text-surface-500 mb-2">اقدامات کلیدی این فاز:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {phaseActions.map((act) => (
                          <div
                            key={act.id}
                            className="flex items-center gap-2 text-xs bg-white dark:bg-surface-800 p-2 rounded-lg border border-surface-200 dark:border-surface-700"
                          >
                            {act.status === "done" ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                            ) : act.status === "in-progress" ? (
                              <Clock className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                            ) : (
                              <CircleDot className="w-3.5 h-3.5 text-surface-400 flex-shrink-0" />
                            )}
                            <span className="truncate text-surface-700 dark:text-surface-300 font-medium">
                              {act.title}
                            </span>
                            <span className="mr-auto text-[10px] text-surface-400">
                              {act.progress}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Maturity Matrix Section */}
      <div className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-6 md:p-8">
        <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-2">
          ماتریس بلوغ فرآیندی واحدها
        </h2>
        <p className="text-xs text-surface-500 mb-6">
          سطح بلوغ هر واحد در ابعاد مختلف ساختار و فرایند سازمانی (مقیاس ۰ تا ۵)
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-200 dark:border-surface-700">
                <th className="text-right py-3 px-4 font-semibold text-surface-700 dark:text-surface-300">واحد سازمانی</th>
                {maturityDimensions.map((dim) => (
                  <th key={dim.id} className="text-center py-3 px-3 font-semibold text-surface-700 dark:text-surface-300 text-xs">
                    {dim.label}
                  </th>
                ))}
                <th className="text-center py-3 px-4 font-semibold text-surface-700 dark:text-surface-300">میانگین بلوغ</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept) => {
                // Mock maturity scores per dimension for visual matrix
                const baseScore = Math.floor(dept.maturityScore / 20);
                const scores = [
                  Math.min(5, baseScore + 1),
                  baseScore,
                  Math.max(1, baseScore - 1),
                  Math.max(1, baseScore - 1),
                  baseScore,
                ];

                return (
                  <tr
                    key={dept.id}
                    className="border-b border-surface-100 dark:border-surface-700/50 hover:bg-surface-50 dark:hover:bg-surface-750/30 transition-colors"
                  >
                    <td className="py-3 px-4 font-medium text-surface-900 dark:text-surface-100">
                      {dept.title}
                    </td>
                    {scores.map((score, idx) => (
                      <td key={idx} className="text-center py-3 px-3">
                        <span
                          className={cn(
                            "inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold",
                            score >= 4
                              ? "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300"
                              : score >= 3
                              ? "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300"
                              : score >= 2
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                              : "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300"
                          )}
                        >
                          {score}/۵
                        </span>
                      </td>
                    ))}
                    <td className="text-center py-3 px-4 font-bold text-brand-600 dark:text-brand-400">
                      {dept.maturityScore}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
