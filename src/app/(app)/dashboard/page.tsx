"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Users,
  GitBranch,
  Table2,
  CheckSquare,
  Network,
  ShoppingCart,
  Settings,
  Dumbbell,
  Wallet,
  Megaphone,
  ArrowLeft,
  Calendar,
  Sparkles,
  Award,
} from "lucide-react";
import ProgressRing from "@/components/ui/ProgressRing";
import { departments } from "@/data/departments";
import { executiveRoutines, performanceScorecard } from "@/data/executive-routine";
import { calculateOverallProgress, calculateDashboardStats } from "@/lib/calculations";
import { useAppStore } from "@/lib/store";
import { useState } from "react";
import { cn } from "@/lib/utils";

const deptIcons: Record<string, React.ElementType> = {
  sales: ShoppingCart,
  operations: Settings,
  training: Dumbbell,
  finance: Wallet,
  marketing: Megaphone,
};

const quickLinks = [
  { href: "/org-chart", label: "چارت سازمانی", icon: Network, color: "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-400" },
  { href: "/raci", label: "ماتریس RACI", icon: Table2, color: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400" },
  { href: "/workflows/OW-01", label: "جذب لید", icon: GitBranch, color: "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400" },
  { href: "/workflows/OW-02", label: "تعیین وقت", icon: GitBranch, color: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400" },
  { href: "/workflows/OW-11", label: "بازگشایی", icon: GitBranch, color: "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-400" },
  { href: "/workflows/OW-17", label: "تعمیرات", icon: GitBranch, color: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400" },
];

export default function DashboardPage() {
  const { actions, workflows, roles, raciEntries } = useAppStore();
  const [activeRoutinePeriod, setActiveRoutinePeriod] = useState<"daily" | "weekly" | "monthly">("daily");

  const overallProgress = calculateOverallProgress(actions);
  const stats = calculateDashboardStats(actions);

  const documentedRoles = roles.length;
  const activeWorkflows = workflows.length;
  const completeRaci = raciEntries.length;

  const kpiCards = [
    { label: "نقش‌های سازمانی", value: documentedRoles, suffix: `از ${roles.length}`, icon: Users },
    { label: "ورکفلوهای عملیاتی", value: activeWorkflows, suffix: "فرایند استاندارد", icon: GitBranch },
    { label: "ماتریس‌های RACI", value: completeRaci, suffix: "فرایند مصوب", icon: Table2 },
    { label: "اقدامات مسدود", value: stats.blocked, suffix: "مورد نیازمند رفع", icon: CheckSquare },
  ];

  const currentRoutines = executiveRoutines.filter((r) => r.period === activeRoutinePeriod);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-gradient-to-l from-brand-700 via-brand-600 to-brand-800 rounded-3xl p-6 md:p-8 text-white flex flex-col md:flex-row items-center gap-6 shadow-xl"
      >
        <div className="flex-1 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-brand-200" />
            <span>واحد خدماتی-فروش‌محور باشگاه کوروش</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black">
            پلتفرم جامع مدیریت تحول و عملیات
          </h1>
          <p className="text-brand-100 text-xs md:text-sm leading-relaxed max-w-2xl">
            زنجیره یکپارچه جذب لید، تجربه عضو، مربیگری ایمن، نگهداشت و کنترل دائمی کیفیت/هزینه تحت راهبری مدیر اجرایی و سرشیفت‌ها.
          </p>
        </div>
        <div className="flex-shrink-0">
          <ProgressRing
            value={overallProgress}
            size={140}
            strokeWidth={12}
            label="تحول کلی"
            variant="on-dark"
          />
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
            className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-4 card-hover shadow-xs"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950 flex items-center justify-center">
                <card.icon className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              </div>
            </div>
            <p className="text-2xl font-black text-surface-900 dark:text-surface-100">
              {card.value}
            </p>
            <p className="text-xs text-surface-600 dark:text-surface-300 mt-1">
              {card.label} <span className="text-surface-500 dark:text-surface-400">({card.suffix})</span>
            </p>
          </motion.div>
        ))}
      </div>

      {/* Department Status */}
      <div className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-6 space-y-4 shadow-xs">
        <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">
          وضعیت بلوغ فرآیندی واحدهای سازمانی
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {departments.map((dept, i) => {
            const DeptIcon = deptIcons[dept.id] || Settings;
            const progressColor =
              dept.maturityScore >= 60
                ? "bg-green-500"
                : dept.maturityScore >= 40
                ? "bg-amber-500"
                : "bg-red-500";
            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
                className="bg-surface-50 dark:bg-surface-900/70 rounded-xl p-3.5 space-y-2 border border-surface-200/80 dark:border-surface-700"
              >
                <div className="flex items-center gap-2">
                  <DeptIcon className="w-4 h-4 text-surface-600 dark:text-surface-300" />
                  <h3 className="text-xs font-bold text-surface-900 dark:text-surface-100">
                    {dept.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${progressColor}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${dept.maturityScore}%` }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.05 }}
                    />
                  </div>
                  <span className="text-xs font-bold text-surface-800 dark:text-surface-200 min-w-[32px] text-left">
                    {dept.maturityScore}%
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Executive Rhythm & Routines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-6 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-200 dark:border-surface-700 pb-3">
            <h2 className="text-base font-bold text-surface-900 dark:text-surface-100 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brand-600" />
              ریتم و جلسات اجرایی مدیر اجرایی (Executive Routine)
            </h2>
            <div className="flex gap-1 bg-surface-100 dark:bg-surface-700 p-1 rounded-xl text-xs font-medium">
              {(["daily", "weekly", "monthly"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setActiveRoutinePeriod(p)}
                  className={cn(
                    "px-3 py-1 rounded-lg transition-all",
                    activeRoutinePeriod === p
                      ? "bg-white dark:bg-surface-800 text-brand-700 dark:text-brand-300 font-bold shadow-xs"
                      : "text-surface-600 dark:text-surface-300 hover:text-surface-900 dark:hover:text-white"
                  )}
                >
                  {p === "daily" ? "روزانه" : p === "weekly" ? "هفتگی" : "ماهانه"}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {currentRoutines.map((routine, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-surface-50 dark:bg-surface-900/70 border border-surface-200/80 dark:border-surface-700 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-surface-900 dark:text-surface-100">
                    {routine.title}
                  </h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300 font-medium">
                    {routine.owner}
                  </span>
                </div>
                <p className="text-xs text-surface-600 dark:text-surface-300">
                  {routine.description}
                </p>
                <div className="text-[11px] text-surface-500 dark:text-surface-400">
                  <span className="font-semibold text-surface-700 dark:text-surface-300">خروجی موردانتظار: </span>
                  {routine.output}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Scorecard Summary */}
        <div className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-6 space-y-4 shadow-xs">
          <h2 className="text-base font-bold text-surface-900 dark:text-surface-100 flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            کارت امتیازی ۱۰۰ امتیازی پرسنل
          </h2>
          <p className="text-xs text-surface-600 dark:text-surface-300">
            ضوابط ارزیابی دوره‌ای عملکرد و پاداش پرسنل باشگاه
          </p>

          <div className="space-y-2.5">
            {performanceScorecard.map((item, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-surface-50 dark:bg-surface-900/70 border border-surface-200/80 dark:border-surface-700 space-y-1"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-surface-900 dark:text-surface-100">{item.category}</span>
                  <span className="font-black text-brand-600 dark:text-brand-400">{item.weight}٪</span>
                </div>
                <p className="text-[11px] text-surface-600 dark:text-surface-300 leading-relaxed">{item.criteria}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Access */}
      <div>
        <h2 className="text-base font-bold text-surface-900 dark:text-surface-100 mb-3">
          دسترسی مستقیم به ماژول‌ها و فرآیندهای کلیدی
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickLinks.map((link, i) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 + i * 0.04 }}
            >
              <Link
                href={link.href}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 card-hover text-center group shadow-2xs"
              >
                <div className={`w-10 h-10 rounded-xl ${link.color} flex items-center justify-center`}>
                  <link.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-surface-800 dark:text-surface-200">
                  {link.label}
                </span>
                <ArrowLeft className="w-4 h-4 text-surface-400 dark:text-surface-500 group-hover:text-brand-500 transition-colors" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
