"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import {
  FileText,
  Ruler,
  MonitorSmartphone,
  Bot,
  CircleCheck,
  CircleDashed,
  LoaderCircle,
  ShieldAlert,
  Eye,
} from "lucide-react";
import { actions } from "@/data/actions";
import {
  calculateOverallProgress,
  getStatusLabel,
} from "@/lib/calculations";
import type { TransformationAction } from "@/types";
import { fa, Reveal, SectionHeading } from "./shared";

const statusVisual: Record<
  TransformationAction["status"],
  { color: string; label: string }
> = {
  "not-started": { color: "text-white/25", label: "شروع نشده" },
  "in-progress": { color: "text-sky-300", label: "در حال انجام" },
  blocked: { color: "text-red-300", label: "مسدود" },
  "in-review": { color: "text-amber-300", label: "در حال بررسی" },
  done: { color: "text-emerald-300", label: "انجام شده" },
};

function StatusIcon({ status }: { status: TransformationAction["status"] }) {
  const cls = statusVisual[status].color;
  if (status === "done")
    return <CircleCheck className={`w-4 h-4 ${cls}`} />;
  if (status === "in-progress")
    return <LoaderCircle className={`w-4 h-4 ${cls} animate-spin [animation-duration:3.5s]`} />;
  if (status === "blocked")
    return <ShieldAlert className={`w-4 h-4 ${cls}`} />;
  if (status === "in-review") return <Eye className={`w-4 h-4 ${cls}`} />;
  return <CircleDashed className={`w-4 h-4 ${cls}`} />;
}

const phaseMeta = [
  {
    phase: 0,
    title: "مستندسازی",
    subtitle: "نوشتنِ واقعیتِ امروز",
    icon: FileText,
    accent: "#7dd3fc",
    desc: "چارت سازمانی هدف، شرح وظایف ۱۳ نقش و مستندسازی ۲۴ ورکفلو؛ اولین قدم برای رهایی از وابستگی به حافظه افراد.",
  },
  {
    phase: 1,
    title: "استانداردسازی",
    subtitle: "قواعد بازی شفاف",
    icon: Ruler,
    accent: "#86efac",
    desc: "ماتریس RACI برای ۴۲ فرایند، چکلیست‌های عملیاتی، KPI هر نقش و SLA فرایندهای بحرانی.",
  },
  {
    phase: 2,
    title: "دیجیتال‌سازی",
    subtitle: "از کاغذ به سامانه",
    icon: MonitorSmartphone,
    accent: "#fcd34d",
    desc: "ثبت دیجیتال ورود و خروج اعضا، نرم‌افزار حسابداری باشگاهی و چکلیست‌های دیجیتال روزانه.",
  },
  {
    phase: 3,
    title: "اتوماسیون و داشبورد",
    subtitle: "تصمیم با داده زنده",
    icon: Bot,
    accent: "#c4b5fd",
    desc: "داشبورد مدیریتی آنلاین، اعلان خودکار تمدید عضویت و گزارش‌دهی خودکار به مدیر اجرایی و مالک.",
  },
];

export default function Phases() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.72", "end 0.55"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section id="phases" className="relative py-24 md:py-32 px-6">
      <div className="absolute inset-0 bg-[radial-gradient(80%_50%_at_50%_100%,rgba(45,148,113,0.07),transparent)] pointer-events-none" />
      <div className="relative max-w-5xl mx-auto">
        <SectionHeading
          kicker="شبیه‌سازی فرایند تحول"
          title={
            <>
              نقشه راه چهارفازی؛ از{" "}
              <span className="bg-gradient-to-l from-brand-200 to-emerald-300 bg-clip-text text-transparent">
                مستندسازی
              </span>{" "}
              تا{" "}
              <span className="bg-gradient-to-l from-amber-200 to-purple-300 bg-clip-text text-transparent">
                اتوماسیون
              </span>
            </>
          }
          description="درصد پیشرفت هر فاز به‌صورت وزنی از وضعیت واقعی ۱۶ اقدام ثبت‌شده در سامانه محاسبه می‌شود — نه عددی ثابت. با اسکرول، خط سفر پیش می‌رود."
        />

        <div ref={timelineRef} className="relative">
          {/* خط عمودی پیشرونده */}
          <div className="absolute top-0 bottom-0 right-[27px] md:right-1/2 md:translate-x-1/2 w-[3px] rounded-full bg-white/8" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute top-0 bottom-0 right-[27px] md:right-1/2 md:translate-x-1/2 w-[3px] rounded-full origin-top bg-gradient-to-b from-sky-300 via-brand-400 to-purple-400 shadow-[0_0_18px_rgba(45,148,113,0.55)]"
          />

          <div className="space-y-14">
            {phaseMeta.map((phase, idx) => {
              const phaseActions = actions.filter(
                (a) => a.phase === phase.phase
              );
              const progress = calculateOverallProgress(phaseActions);
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={phase.phase}
                  className={`relative flex items-start gap-6 md:gap-0 md:flex-row ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* گره فاز روی خط */}
                  <div className="absolute right-0 md:right-1/2 md:translate-x-1/2 z-10 pt-1">
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 18,
                      }}
                      className="w-14 h-14 rounded-2xl border-2 flex items-center justify-center bg-[#071a12] shadow-lg"
                      style={{ borderColor: phase.accent }}
                    >
                      <phase.icon
                        className="w-6 h-6"
                        style={{ color: phase.accent }}
                      />
                    </motion.div>
                  </div>

                  {/* کارت فاز */}
                  <div
                    className={`mr-20 md:mr-0 md:w-1/2 ${
                      isEven ? "md:pl-14" : "md:pr-14"
                    }`}
                  >
                    <Reveal>
                      <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm overflow-hidden">
                        <div
                          className="p-6 space-y-3"
                          style={{
                            background: `linear-gradient(135deg, ${phase.accent}14, transparent 65%)`,
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p
                                className="text-[11px] font-black tracking-widest"
                                style={{ color: phase.accent }}
                              >
                                فاز {fa(phase.phase)}
                              </p>
                              <h3 className="text-xl font-black text-white mt-1">
                                {phase.title}
                              </h3>
                              <p className="text-xs text-white/45 font-medium mt-0.5">
                                {phase.subtitle}
                              </p>
                            </div>
                            <div className="text-center flex-shrink-0">
                              <p
                                className="text-3xl font-black tabular-nums"
                                style={{ color: phase.accent }}
                              >
                                {fa(progress)}٪
                              </p>
                              <p className="text-[10px] text-white/40 font-bold mt-0.5">
                                پیشرفت وزنی
                              </p>
                            </div>
                          </div>
                          <p className="text-[13px] text-white/60 leading-7">
                            {phase.desc}
                          </p>
                          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${progress}%` }}
                              viewport={{ once: true, margin: "-80px" }}
                              transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full rounded-full"
                              style={{ background: phase.accent }}
                            />
                          </div>
                        </div>

                        {/* اقدامات واقعی این فاز */}
                        <div className="px-6 py-5 border-t border-white/8 space-y-2.5">
                          <p className="text-[10px] font-bold text-white/35 tracking-wide">
                            اقدامات ثبت‌شده این فاز ({fa(phaseActions.length)} اقدام)
                          </p>
                          {phaseActions.map((act) => (
                            <div
                              key={act.id}
                              className="flex items-center gap-2.5 text-xs"
                            >
                              <StatusIcon status={act.status} />
                              <span className="font-medium text-white/70 flex-1 leading-6">
                                {act.title}
                              </span>
                              <span
                                className={`text-[10px] font-bold ${statusVisual[act.status].color}`}
                              >
                                {getStatusLabel(act.status)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Reveal>
                  </div>

                  {/* فاصله سمت مقابل در دسکتاپ */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
