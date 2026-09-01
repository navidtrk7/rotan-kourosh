"use client";

import Link from "next/link";
import { motion } from "motion/react";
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
  ArrowLeft,
} from "lucide-react";
import { workflows } from "@/data/workflows";
import { fa, Reveal, SectionHeading } from "./shared";

const routes = [
  {
    href: "/dashboard",
    title: "داشبورد مدیریت",
    description:
      "نمای کلان درصد تحول، کارت‌های KPI، وضعیت بلوغ واحدها و دسترسی سریع به ماژول‌ها",
    icon: LayoutDashboard,
    color: "from-brand-500/20 to-emerald-400/20",
    border: "border-brand-400/30",
  },
  {
    href: "/org-chart",
    title: "چارت سازمانی تعاملی",
    description:
      "نمودار درختی ۱۳ نقش با React Flow، قابلیت زوم، پنل کناری نقش و سوئیچ As-Is / To-Be",
    icon: Network,
    color: "from-purple-500/20 to-violet-400/20",
    border: "border-purple-400/30",
  },
  {
    href: "/roles",
    title: "فهرست نقش‌ها",
    description:
      "گرید کارت‌های ۱۳ نقش سازمانی با فیلتر واحد و جزئیات کامل شرح وظایف، KPI و اختیارات",
    icon: Users,
    color: "from-blue-500/20 to-sky-400/20",
    border: "border-blue-400/30",
  },
  {
    href: "/raci",
    title: "ماتریس RACI",
    description:
      "جدول تعاملی ۴۲ فرایند با فیلتر دسته‌بندی و هایلایت ستون نقش انتخابی",
    icon: Table2,
    color: "from-amber-500/20 to-orange-400/20",
    border: "border-amber-400/30",
  },
  {
    href: "/workflows",
    title: "کاتالوگ ورکفلوها",
    description:
      "۲۴ ورکفلوی عملیاتی در ۳ گروه رنگی (عضو و درآمد، عملیات، پشتیبانی) با سطوح ریسک",
    icon: GitBranch,
    color: "from-green-500/20 to-lime-400/20",
    border: "border-green-400/30",
  },
  {
    href: "/process-map",
    title: "معماری فرایندها",
    description:
      "ساختار ۳ سطحی L0 → L1 → L2 همراه با شاخص‌های بلوغ فرایندی",
    icon: Map,
    color: "from-cyan-500/20 to-teal-400/20",
    border: "border-cyan-400/30",
  },
  {
    href: "/checklists",
    title: "چکلیست‌های عملیاتی",
    description:
      "بازگشایی، حین شیفت، بستن و هفتگی با نوارهای پیشرفت زنده و هشدار اقلام بحرانی",
    icon: CheckSquare,
    color: "from-red-500/20 to-pink-400/20",
    border: "border-red-400/30",
  },
  {
    href: "/transformation",
    title: "نقشه راه تحول",
    description:
      "تایم‌لاین فازهای گذار (۰ تا ۳) و ماتریس بلوغ ۵ بعدی واحدها",
    icon: ArrowRightLeft,
    color: "from-indigo-500/20 to-blue-400/20",
    border: "border-indigo-400/30",
  },
  {
    href: "/actions",
    title: "اقدامات تحول",
    description:
      "فهرست ۱۶ اقدام ثبت‌شده با مسئولین، موعدها، موانع و کشوی شواهد انجام",
    icon: ListTodo,
    color: "from-yellow-500/20 to-amber-400/20",
    border: "border-yellow-400/30",
  },
  {
    href: "/kpi",
    title: "شاخص‌های عملکرد",
    description:
      "نمودارهای بصری Recharts برای درآمد، جذب، نگهداشت، NPS و کیفیت عملیات",
    icon: BarChart3,
    color: "from-pink-500/20 to-rose-400/20",
    border: "border-pink-400/30",
  },
];

const workflowCategories = [
  {
    id: "member-revenue",
    title: "جریان عضو و درآمد",
    description: "زنجیره کامل جذب، فروش، نگهداشت و بازیابی عضو",
    color: "text-green-300",
    bg: "bg-green-500/10 border-green-400/20",
  },
  {
    id: "daily-ops",
    title: "عملیات روزانه",
    description: "بازگشایی، تردد، نظافت، بستن و مدیریت شکایات",
    color: "text-blue-300",
    bg: "bg-blue-500/10 border-blue-400/20",
  },
  {
    id: "support-control",
    title: "پشتیبانی و کنترل",
    description: "تعمیرات، خرید، مالی، استخدام، ایمنی و داده",
    color: "text-amber-300",
    bg: "bg-amber-500/10 border-amber-400/20",
  },
];

export default function Routes() {
  const memberRevenueWfs = workflows.filter(
    (w) => w.category === "member-revenue"
  );
  const dailyOpsWfs = workflows.filter((w) => w.category === "daily-ops");
  const supportWfs = workflows.filter((w) => w.category === "support-control");

  return (
    <section id="routes" className="relative py-24 md:py-32 px-6">
      <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(99,102,241,0.04),transparent)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          kicker="ناوبری تفکیک‌شده"
          title={
            <>
              ده مسیر مجزا برای{" "}
              <span className="bg-gradient-to-l from-indigo-200 to-purple-300 bg-clip-text text-transparent">
                هر نیاز مدیریتی
              </span>
            </>
          }
          description="هر ماژول روی آدرس مستقل خود قرار دارد؛ داشبورد در /dashboard، نقش‌ها در /roles و هر ورکفلو با کد OW در /workflows/[flowId] قابل دسترسی است."
        />

        {/* گرید مسیرهای اصلی */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {routes.map((route, i) => (
            <Reveal key={route.href} delay={i * 0.04}>
              <Link
                href={route.href}
                className="group block h-full rounded-3xl border bg-white/[0.03] backdrop-blur-sm hover:bg-white/[0.06] transition-all duration-300 overflow-hidden hover:-translate-y-1"
                style={{ borderColor: "rgba(255,255,255,0.08)" }}
              >
                <div
                  className={`p-6 bg-gradient-to-br ${route.color} border-b border-white/8`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <route.icon className="w-7 h-7 text-white/80" />
                    <ArrowLeft className="w-4 h-4 text-white/30 transition-all group-hover:text-white/70 group-hover:-translate-x-1" />
                  </div>
                  <h3 className="text-lg font-black text-white leading-snug">
                    {route.title}
                  </h3>
                </div>
                <div className="p-6">
                  <p className="text-[13px] text-white/55 leading-7">
                    {route.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-white/8 flex items-center justify-between">
                    <span className="font-mono text-[11px] text-white/30">
                      {route.href}
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* دسته‌بندی ورکفلوها */}
        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-8">
            <div className="mb-8">
              <h3 className="text-2xl font-black text-white mb-2">
                ۲۴ ورکفلو در سه دسته عملیاتی
              </h3>
              <p className="text-sm text-white/50">
                هر دسته با کد رنگی و آیکون مخصوص؛ کلیک روی هر ورکفلو، دیاگرام
                تعاملی آن را باز می‌کند.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {workflowCategories.map((cat) => {
                const wfs =
                  cat.id === "member-revenue"
                    ? memberRevenueWfs
                    : cat.id === "daily-ops"
                    ? dailyOpsWfs
                    : supportWfs;

                return (
                  <div
                    key={cat.id}
                    className={`rounded-2xl border ${cat.bg} p-5 space-y-3`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className={`text-sm font-black ${cat.color}`}>
                        {cat.title}
                      </h4>
                      <span className="text-[10px] font-mono font-bold text-white/30">
                        {fa(wfs.length)} ورکفلو
                      </span>
                    </div>
                    <p className="text-[11px] text-white/40 leading-5">
                      {cat.description}
                    </p>
                    <div className="space-y-1.5 pt-2">
                      {wfs.slice(0, 5).map((wf) => (
                        <Link
                          key={wf.id}
                          href={`/workflows/${wf.id}`}
                          className="flex items-center gap-2 text-[11px] font-medium text-white/65 hover:text-white/90 transition-colors group"
                        >
                          <span className="font-mono text-[9px] text-white/30 w-10 flex-shrink-0">
                            {wf.id}
                          </span>
                          <span className="flex-1 leading-5">{wf.title}</span>
                          <ArrowLeft className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      ))}
                      {wfs.length > 5 && (
                        <p className="text-[10px] text-white/30 font-bold pt-1">
                          + {fa(wfs.length - 5)} ورکفلوی دیگر…
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
