"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Network,
  Users,
  Table2,
  GitBranch,
  Map,
  CheckSquare,
  ArrowRightLeft,
  ListTodo,
  BarChart3,
  X,
  Home,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "داشبورد", icon: LayoutDashboard },
  { href: "/org-chart", label: "چارت سازمانی", icon: Network },
  { href: "/roles", label: "نقش‌ها", icon: Users },
  { href: "/raci", label: "ماتریس RACI", icon: Table2 },
  { href: "/workflows", label: "ورکفلوها", icon: GitBranch },
  { href: "/process-map", label: "معماری فرایندها", icon: Map },
  { href: "/checklists", label: "چکلیست‌ها", icon: CheckSquare },
  { href: "/transformation", label: "نقشه راه تحول", icon: ArrowRightLeft },
  { href: "/actions", label: "اقدامات تحول", icon: ListTodo },
  { href: "/kpi", label: "شاخص‌های عملکرد", icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useAppStore();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn("app-sidebar", sidebarOpen && "open")}
        aria-label="ناوبری اصلی"
      >
        {/* Logo / Brand */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-surface-200 dark:border-surface-700">
          <Link href="/dashboard" className="flex items-center gap-2" onClick={() => setSidebarOpen(false)}>
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">ک</span>
            </div>
            <div>
              <h1 className="text-sm font-bold text-surface-900 dark:text-surface-100">باشگاه کوروش</h1>
              <p className="text-[10px] text-surface-600 dark:text-surface-300">مدیریت تحول</p>
            </div>
          </Link>
          <button
            className="lg:hidden p-1 rounded-md hover:bg-surface-100 dark:hover:bg-surface-700"
            onClick={() => setSidebarOpen(false)}
            aria-label="بستن منو"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150",
                  isActive
                    ? "bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-400"
                    : "text-surface-700 hover:bg-surface-100 hover:text-surface-900 dark:text-surface-300 dark:hover:bg-surface-700 dark:hover:text-white"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="mt-auto p-4 border-t border-surface-200 dark:border-surface-700 space-y-2">
          <Link
            href="/"
            className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>صفحه معرفی پروژه (لندینگ)</span>
          </Link>
          <p className="text-[11px] text-surface-500 dark:text-surface-400 text-center">
            نسخه ۱.۰ — MVP داخلی
          </p>
        </div>
      </aside>
    </>
  );
}
