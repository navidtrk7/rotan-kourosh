"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronDown, ChevronLeft } from "lucide-react";
import { workflows } from "@/data/workflows";
import { cn } from "@/lib/utils";

const processMap = {
  L0: [
    { id: "L0-main", title: "فرایندهای اصلی", category: "main" as const, children: ["L1-sales", "L1-training", "L1-daily"] },
    { id: "L0-mgmt", title: "فرایندهای مدیریتی", category: "management" as const, children: ["L1-finance", "L1-hr"] },
    { id: "L0-support", title: "فرایندهای پشتیبان", category: "support" as const, children: ["L1-maintenance", "L1-safety", "L1-marketing"] },
  ],
  L1: [
    { id: "L1-sales", title: "فروش و عضویت", workflowIds: ["OW-01", "OW-02", "OW-03", "OW-06", "OW-08", "OW-09", "OW-10"] },
    { id: "L1-training", title: "ارائه خدمات تمرینی", workflowIds: ["OW-04", "OW-05"] },
    { id: "L1-daily", title: "عملیات روزانه", workflowIds: ["OW-11", "OW-12", "OW-13", "OW-14", "OW-15", "OW-16"] },
    { id: "L1-finance", title: "مالی", workflowIds: ["OW-19", "OW-20", "OW-21"] },
    { id: "L1-hr", title: "منابع انسانی", workflowIds: ["OW-22"] },
    { id: "L1-maintenance", title: "نگهداری", workflowIds: ["OW-17", "OW-18"] },
    { id: "L1-safety", title: "ایمنی", workflowIds: ["OW-23"] },
    { id: "L1-marketing", title: "مارکتینگ", workflowIds: ["OW-07", "OW-24"] },
  ],
};

const categoryColors = {
  main: "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800",
  management: "bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800",
  support: "bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800",
};

export default function ProcessMapPage() {
  const [expandedL0, setExpandedL0] = useState<string | null>("L0-main");
  const [expandedL1, setExpandedL1] = useState<string | null>(null);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">معماری فرایندها</h1>
        <p className="text-sm text-surface-500 mt-1">نقشه سطح صفر تا دو فرایندهای باشگاه — از کارت سطح بالا به ورکفلوی جزئی drill-down کنید</p>
      </div>

      {/* L0 */}
      <div className="space-y-4">
        {processMap.L0.map((l0, i) => (
          <motion.div
            key={l0.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <button
              onClick={() => setExpandedL0(expandedL0 === l0.id ? null : l0.id)}
              className={cn("w-full text-right rounded-xl border-2 p-5 transition-all", categoryColors[l0.category], expandedL0 === l0.id ? "shadow-md" : "")}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-surface-400">L0</span>
                  <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">{l0.title}</h2>
                </div>
                <ChevronDown className={cn("w-5 h-5 text-surface-400 transition-transform", expandedL0 === l0.id && "rotate-180")} />
              </div>
            </button>

            {/* L1 */}
            {expandedL0 === l0.id && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="pr-6 mt-3 space-y-3">
                {processMap.L1.filter((l1) => l0.children.includes(l1.id)).map((l1) => {
                  const wfs = l1.workflowIds.map((id) => workflows.find((w) => w.id === id)).filter(Boolean);
                  const avgMaturity = wfs.length > 0 ? Math.round(wfs.reduce((sum, w) => sum + (w?.maturityScore || 0), 0) / wfs.length) : 0;

                  return (
                    <div key={l1.id}>
                      <button
                        onClick={() => setExpandedL1(expandedL1 === l1.id ? null : l1.id)}
                        className="w-full text-right bg-white dark:bg-surface-800 rounded-lg border border-surface-200 dark:border-surface-700 p-4 hover:shadow-sm transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-mono text-surface-400">L1</span>
                            <h3 className="text-sm font-bold text-surface-800 dark:text-surface-200">{l1.title}</h3>
                            <span className="text-[10px] bg-surface-100 dark:bg-surface-700 text-surface-500 px-2 py-0.5 rounded-full">{wfs.length} ورکفلو</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1.5">
                              <div className="w-16 h-1.5 bg-surface-100 dark:bg-surface-700 rounded-full overflow-hidden">
                                <div className={cn("h-full rounded-full", avgMaturity >= 50 ? "bg-green-500" : avgMaturity >= 30 ? "bg-amber-500" : "bg-red-500")} style={{ width: `${avgMaturity}%` }} />
                              </div>
                              <span className="text-[10px] text-surface-400">{avgMaturity}%</span>
                            </div>
                            <ChevronDown className={cn("w-4 h-4 text-surface-400 transition-transform", expandedL1 === l1.id && "rotate-180")} />
                          </div>
                        </div>
                      </button>

                      {/* L2 - Workflows */}
                      {expandedL1 === l1.id && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="pr-6 mt-2 space-y-2">
                          {wfs.map((wf) => wf && (
                            <Link
                              key={wf.id}
                              href={`/workflows/${wf.id}`}
                              className="flex items-center justify-between bg-surface-50 dark:bg-surface-700 rounded-lg p-3 hover:bg-brand-50 dark:hover:bg-brand-950 transition-colors group"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-xs font-mono text-surface-400">L2</span>
                                <span className="text-xs font-mono text-surface-400">{wf.id}</span>
                                <span className="text-sm text-surface-700 dark:text-surface-300">{wf.title}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] text-surface-400">{wf.maturityScore}%</span>
                                <ChevronLeft className="w-4 h-4 text-surface-300 group-hover:text-brand-500" />
                              </div>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
