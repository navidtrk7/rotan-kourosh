"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
import { roles } from "@/data/roles";
import { departments } from "@/data/departments";

function getRoleIcon(iconName?: string) {
  if (!iconName) return LucideIcons.User;
  return ((LucideIcons as unknown) as Record<string, React.ElementType>)[iconName] || LucideIcons.User;
}

export default function RolesPage() {
  const [activeDept, setActiveDept] = useState<string | "all">("all");

  const filtered = activeDept === "all" ? roles : roles.filter((r) => r.department === activeDept);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">نقش‌ها</h1>
        <p className="text-sm text-surface-500 mt-1">لیست نقش‌های سازمانی باشگاه کوروش</p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setActiveDept("all")}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            activeDept === "all"
              ? "bg-brand-600 text-white"
              : "bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-600"
          }`}
        >
          همه
        </button>
        {departments.map((dept) => (
          <button
            key={dept.id}
            onClick={() => setActiveDept(dept.id)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeDept === dept.id
                ? "bg-brand-600 text-white"
                : "bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-600"
            }`}
          >
            {dept.title}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((role, i) => {
          const Icon = getRoleIcon(role.icon);
          return (
            <motion.div
              key={role.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
            >
              <Link
                href={`/roles/${role.id}`}
                className="block bg-white dark:bg-surface-800 rounded-xl border border-surface-200 dark:border-surface-700 p-4 card-hover h-full"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-50 dark:bg-brand-950 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">
                      {role.title}
                    </h3>
                    <p className="text-[11px] text-surface-400">{role.code}</p>
                  </div>
                </div>
                <p className="text-xs text-surface-600 dark:text-surface-400 line-clamp-2 mb-3">
                  {role.purpose}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] bg-surface-100 dark:bg-surface-700 text-surface-500 px-2 py-0.5 rounded-full">
                    {role.kpis.length} KPI
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                    role.authorityLevel === "high"
                      ? "bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400"
                      : role.authorityLevel === "medium"
                      ? "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400"
                      : "bg-surface-100 text-surface-500 dark:bg-surface-700"
                  }`}>
                    {role.authorityLevel === "high" ? "اختیار بالا" : role.authorityLevel === "medium" ? "اختیار متوسط" : "اختیار پایین"}
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
