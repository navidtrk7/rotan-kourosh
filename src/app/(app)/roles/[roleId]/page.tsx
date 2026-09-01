"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { roles } from "@/data/roles";
import { people } from "@/data/people";
import { workflows } from "@/data/workflows";
import { raciEntries } from "@/data/raci";
import { cn } from "@/lib/utils";

function getRoleIcon(iconName?: string) {
  if (!iconName) return LucideIcons.User;
  return ((LucideIcons as unknown) as Record<string, React.ElementType>)[iconName] || LucideIcons.User;
}

const tabs = [
  { id: "responsibilities", label: "شرح وظایف" },
  { id: "kpis", label: "KPI و شاخص‌ها" },
  { id: "authority", label: "حدود اختیار" },
  { id: "org", label: "جایگاه در سازمان" },
];

export default function RoleDetailPage({ params }: { params: Promise<{ roleId: string }> }) {
  const { roleId } = use(params);
  const role = roles.find((r) => r.id === roleId);
  const [activeTab, setActiveTab] = useState("responsibilities");

  if (!role) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center">
        <h1 className="text-xl font-bold text-surface-900 dark:text-surface-100">نقش یافت نشد</h1>
        <Link href="/roles" className="text-brand-600 text-sm mt-2 inline-block">بازگشت به لیست نقش‌ها</Link>
      </div>
    );
  }

  const Icon = getRoleIcon(role.icon);
  const person = people.find((p) => p.assignedRoleIds.includes(role.id));
  const parentRole = roles.find((r) => r.id === role.reportsTo);
  const childRoles = roles.filter((r) => r.reportsTo === role.id);
  const relatedWorkflows = workflows.filter((w) => w.ownerRoleId === role.id || w.steps.some((s) => s.ownerRoleId === role.id));
  const relatedRaci = raciEntries.filter((e) => e.assignments[role.code] !== null && e.assignments[role.code] !== undefined);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-surface-500 mb-6">
        <Link href="/roles" className="hover:text-brand-600">نقش‌ها</Link>
        <ArrowRight className="w-3 h-3 rotate-180" />
        <span className="text-surface-800 dark:text-surface-200">{role.title}</span>
      </div>

      {/* Header */}
      <div className="bg-white dark:bg-surface-800 rounded-xl border border-surface-200 dark:border-surface-700 p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-brand-50 dark:bg-brand-950 flex items-center justify-center flex-shrink-0">
            <Icon className="w-7 h-7 text-brand-600 dark:text-brand-400" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-surface-900 dark:text-surface-100">{role.title}</h1>
              <span className="text-xs bg-surface-100 dark:bg-surface-700 text-surface-500 px-2 py-0.5 rounded-full">{role.code}</span>
            </div>
            <p className="text-sm text-surface-600 dark:text-surface-400">{role.purpose}</p>
            {person && person.status !== "vacant" && (
              <p className="text-xs text-surface-400 mt-2">متصدی فعلی: {person.fullName}</p>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-surface-100 dark:bg-surface-700 rounded-lg p-1 mb-6 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap",
              activeTab === tab.id
                ? "bg-white dark:bg-surface-800 text-brand-700 dark:text-brand-400 shadow-sm"
                : "text-surface-500 hover:text-surface-700"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white dark:bg-surface-800 rounded-xl border border-surface-200 dark:border-surface-700 p-6">
        {activeTab === "responsibilities" && (
          <div>
            <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-4">شرح وظایف</h2>
            <ul className="space-y-2">
              {role.responsibilities.map((r, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-surface-700 dark:text-surface-300">
                  <span className="w-6 h-6 rounded-full bg-brand-50 dark:bg-brand-950 flex items-center justify-center flex-shrink-0 text-xs font-bold text-brand-600">{i + 1}</span>
                  {r}
                </li>
              ))}
            </ul>
            {relatedWorkflows.length > 0 && (
              <div className="mt-6 pt-6 border-t border-surface-200 dark:border-surface-700">
                <h3 className="text-sm font-semibold text-surface-700 dark:text-surface-300 mb-3">ورکفلوهای مرتبط</h3>
                <div className="flex flex-wrap gap-2">
                  {relatedWorkflows.map((wf) => (
                    <Link key={wf.id} href={`/workflows/${wf.id}`} className="text-xs bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-400 px-3 py-1.5 rounded-lg hover:bg-brand-50 hover:text-brand-600 transition-colors">
                      {wf.id} — {wf.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "kpis" && (
          <div>
            <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-4">شاخص‌های عملکرد</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {role.kpis.map((kpi, i) => (
                <div key={i} className="bg-surface-50 dark:bg-surface-700 rounded-xl p-4">
                  <p className="text-sm font-semibold text-surface-800 dark:text-surface-200">{kpi.label}</p>
                  <p className="text-lg font-bold text-brand-600 dark:text-brand-400 mt-1">{kpi.target}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "authority" && (
          <div>
            <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-4">حدود اختیار</h2>
            <div className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium",
              role.authorityLevel === "high" ? "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-400" :
              role.authorityLevel === "medium" ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400" :
              "bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-400"
            )}>
              سطح اختیار: {role.authorityLevel === "high" ? "بالا" : role.authorityLevel === "medium" ? "متوسط" : "پایین"}
            </div>
            {relatedRaci.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-surface-700 dark:text-surface-300 mb-3">نقش در فرایندها (RACI)</h3>
                <div className="space-y-2">
                  {relatedRaci.map((entry) => (
                    <div key={entry.processId} className="flex items-center gap-3 text-sm">
                      <span className={cn("w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold", `raci-${entry.assignments[role.code]}`)}>
                        {entry.assignments[role.code]}
                      </span>
                      <span className="text-surface-700 dark:text-surface-300">{entry.processName}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "org" && (
          <div>
            <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-4">جایگاه در سازمان</h2>
            <div className="space-y-4">
              {parentRole && (
                <div>
                  <p className="text-xs text-surface-500 mb-1">گزارش‌دهی به</p>
                  <Link href={`/roles/${parentRole.id}`} className="inline-flex items-center gap-2 bg-surface-50 dark:bg-surface-700 rounded-lg px-4 py-2 hover:bg-brand-50 dark:hover:bg-brand-950 transition-colors">
                    <span className="text-sm font-medium text-surface-800 dark:text-surface-200">{parentRole.title}</span>
                    <span className="text-xs text-surface-400">{parentRole.code}</span>
                  </Link>
                </div>
              )}
              {childRoles.length > 0 && (
                <div>
                  <p className="text-xs text-surface-500 mb-2">زیرمجموعه‌ها</p>
                  <div className="flex flex-wrap gap-2">
                    {childRoles.map((child) => (
                      <Link key={child.id} href={`/roles/${child.id}`} className="inline-flex items-center gap-2 bg-surface-50 dark:bg-surface-700 rounded-lg px-4 py-2 hover:bg-brand-50 dark:hover:bg-brand-950 transition-colors">
                        <span className="text-sm font-medium text-surface-800 dark:text-surface-200">{child.title}</span>
                        <span className="text-xs text-surface-400">{child.code}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              <Link href="/org-chart" className="inline-flex items-center gap-2 text-sm text-brand-600 hover:text-brand-700 mt-4">
                مشاهده چارت کامل سازمانی
                <ArrowRight className="w-4 h-4 rotate-180" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
