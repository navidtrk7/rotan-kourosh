"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  TrendingUp,
  Users,
  Smile,
  ShieldAlert,
  Calendar,
  Sparkles,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const monthlySalesData = [
  { month: "فروردین", sales: 42, target: 40, revenue: 180 },
  { month: "اردیبهشت", sales: 48, target: 45, revenue: 210 },
  { month: "خرداد", sales: 55, target: 50, revenue: 245 },
  { month: "تیر", sales: 62, target: 55, revenue: 280 },
  { month: "مرداد", sales: 58, target: 60, revenue: 260 },
  { month: "شهریور", sales: 65, target: 60, revenue: 310 },
];

const retentionData = [
  { month: "فروردین", retention: 68, churn: 12 },
  { month: "اردیبهشت", retention: 71, churn: 10 },
  { month: "خرداد", retention: 74, churn: 9 },
  { month: "تیر", retention: 76, churn: 8 },
  { month: "مرداد", retention: 78, churn: 7 },
  { month: "شهریور", retention: 82, churn: 6 },
];

const opsScores = [
  { category: "نظافت سالن", score: 92 },
  { category: "آمادگی تجهیزات", score: 95 },
  { category: "پاسخ به شکایت", score: 85 },
  { category: "رضایت مراجعین", score: 88 },
  { category: "ایمنی و حفاظت", score: 98 },
];

export default function KpiPage() {
  const [timeRange, setTimeRange] = useState<"monthly" | "weekly">("monthly");

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-brand-600" />
            داشبورد شاخص‌های کلیدی عملکرد (KPI)
          </h1>
          <p className="text-sm text-surface-600 dark:text-surface-300 mt-1">
            پایش مستمر شاخص‌های رشد، مالی، نگهداشت اعضا و کیفیت عملیات
          </p>
        </div>

        <div className="inline-flex bg-surface-100 dark:bg-surface-800 p-1 rounded-xl border border-surface-200 dark:border-surface-700">
          <button
            onClick={() => setTimeRange("monthly")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              timeRange === "monthly"
                ? "bg-white dark:bg-surface-700 text-brand-700 dark:text-brand-300 shadow-sm"
                : "text-surface-600 dark:text-surface-300 hover:text-surface-900 dark:hover:text-white"
            }`}
          >
            شش ماه اخیر
          </button>
          <button
            onClick={() => setTimeRange("weekly")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              timeRange === "weekly"
                ? "bg-white dark:bg-surface-700 text-brand-700 dark:text-brand-300 shadow-sm"
                : "text-surface-600 dark:text-surface-300 hover:text-surface-900 dark:hover:text-white"
            }`}
          >
            هفتگی
          </button>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-5 space-y-2"
        >
          <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950 flex items-center justify-center text-brand-600">
            <Users className="w-5 h-5" />
          </div>
          <span className="text-xs text-surface-600 dark:text-surface-300 block">فروش عضویت جدید (ماه جاری)</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-surface-900 dark:text-surface-100">۶۵</span>
            <span className="text-xs text-green-700 dark:text-green-400 font-bold">+۱۲٪ نسبت به هدف</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-5 space-y-2"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-blue-600">
            <TrendingUp className="w-5 h-5" />
          </div>
          <span className="text-xs text-surface-600 dark:text-surface-300 block">نرخ نگهداشت اعضا</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-surface-900 dark:text-surface-100">۸۲٪</span>
            <span className="text-xs text-green-700 dark:text-green-400 font-bold">+۵٪ ارتقا</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-5 space-y-2"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950 flex items-center justify-center text-amber-600">
            <Smile className="w-5 h-5" />
          </div>
          <span className="text-xs text-surface-500 block">شاخص رضایت اعضا (NPS)</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-surface-900 dark:text-surface-100">+۷۴</span>
            <span className="text-xs text-green-600 font-bold">بسیار عالی</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-5 space-y-2"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950 flex items-center justify-center text-purple-600">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xs text-surface-500 block">امتیاز کیفیت نظافت و محیط</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-surface-900 dark:text-surface-100">۹۲٪</span>
            <span className="text-xs text-brand-600 font-bold">مطابق استاندارد</span>
          </div>
        </motion.div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales & Revenue Trend */}
        <div className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-6 space-y-4">
          <h3 className="text-base font-bold text-surface-900 dark:text-surface-100">
            روند فروش عضویت و درآمد ماهانه (میلیون تومان)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySalesData}>
                <defs>
                  <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2d9471" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#2d9471" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-surface-800)",
                    color: "white",
                    borderRadius: "8px",
                    direction: "rtl",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2d9471"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#salesGrad)"
                  name="درآمد"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Retention Trend */}
        <div className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-6 space-y-4">
          <h3 className="text-base font-bold text-surface-900 dark:text-surface-100">
            نرخ نگهداشت عضو (%) در مقایسه با نرخ ریزش
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={retentionData}>
                <defs>
                  <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-surface-800)",
                    color: "white",
                    borderRadius: "8px",
                    direction: "rtl",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="retention"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#retGrad)"
                  name="نرخ نگهداشت"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Operational Quality Scores */}
        <div className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-6 space-y-4 lg:col-span-2">
          <h3 className="text-base font-bold text-surface-900 dark:text-surface-100">
            امتیاز ارزیابی کیفی عملیات و خدمات
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={opsScores}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="category" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-surface-800)",
                    color: "white",
                    borderRadius: "8px",
                    direction: "rtl",
                  }}
                />
                <Bar dataKey="score" fill="#2d9471" radius={[6, 6, 0, 0]} name="امتیاز" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
