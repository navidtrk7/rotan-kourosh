"use client";

import { useMemo, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, MousePointerClick, Sparkles } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { calculateOverallProgress } from "@/lib/calculations";
import { Counter, easeOutExpo, fa } from "./shared";

/** مواضع قطعی ذرات برای جلوگیری از ناسازگاری SSR */
function useParticles(count: number) {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 41 + 7) % 100,
        top: (i * 23 + 11) % 100,
        size: 2 + (i % 3),
        duration: 5 + (i % 6),
        delay: (i % 8) * 0.7,
        drift: 10 + (i % 4) * 8,
      })),
    [count]
  );
}

export default function Hero({
  progress: initialProgress,
  initialCounts,
}: {
  progress: number;
  initialCounts?: {
    workflows: number;
    roles: number;
    raci: number;
    checklists: number;
  };
}) {
  const heroRef = useRef<HTMLElement>(null);
  const particles = useParticles(26);
  const prefersReducedMotion = useReducedMotion();
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const { actions, workflows, roles, raciEntries, checklists } = useAppStore();

  const progress = hydrated ? calculateOverallProgress(actions) : initialProgress;
  const heroStats = [
    { value: hydrated ? workflows.length : (initialCounts?.workflows ?? 24), suffix: "", label: "ورکفلوی عملیاتی مستند" },
    { value: hydrated ? roles.length : (initialCounts?.roles ?? 13), suffix: "", label: "نقش سازمانی با شرح وظایف" },
    { value: hydrated ? raciEntries.length : (initialCounts?.raci ?? 42), suffix: "", label: "فرایند در ماتریس RACI" },
    { value: hydrated ? checklists.length : (initialCounts?.checklists ?? 39), suffix: "", label: "آیتم چکلیست اجرایی" },
  ];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col overflow-hidden"
    >
      {/* لایه پس‌زمینه سینمایی */}
      <div className="absolute inset-0 bg-[radial-gradient(130%_120%_at_85%_-10%,#10402f_0%,#06170f_48%,#030b08_100%)]" />

      {/* شبکه مختصات محو */}
      <div
        className="absolute inset-0 opacity-[0.14] [mask-image:radial-gradient(75%_60%_at_50%_35%,black,transparent)]"
        style={{
          backgroundImage:
            "linear-gradient(to left, rgba(122,212,175,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(122,212,175,0.35) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* هاله‌های نور شناور (Aurora) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { scale: glowScale }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 50, -30, 0],
                  y: [0, -35, 25, 0],
                  scale: [1, 1.18, 0.94, 1],
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-12%] left-[8%] w-[42rem] h-[42rem] rounded-full bg-brand-500/25 blur-[130px]"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, -45, 30, 0],
                  y: [0, 30, -25, 0],
                  scale: [1, 0.9, 1.15, 1],
                }
          }
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-[-18%] right-[4%] w-[36rem] h-[36rem] rounded-full bg-emerald-400/12 blur-[120px]"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.35, 0.7, 0.35], scale: [1, 1.1, 1] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[30%] right-[32%] w-[22rem] h-[22rem] rounded-full bg-amber-400/8 blur-[110px]"
        />
      </motion.div>

      {/* ذرات معلق */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          {particles.map((p, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-brand-200/70"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -p.drift, 0],
                opacity: [0.15, 0.8, 0.15],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: p.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* محتوای اصلی */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative flex-1 flex items-center justify-center px-6 pt-32 pb-16"
      >
        <div className="max-w-4xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs font-bold text-brand-200"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            پلتفرم مدیریت تحول باشگاه کوروش — برنامه گذار از سنتی به مدرن
          </motion.div>

          <h1 className="space-y-3">
            <motion.span
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: easeOutExpo }}
              className="block text-2xl md:text-4xl font-bold text-white/70"
            >
              از دفترچه‌های کاغذی و تصمیم‌های شفاهی…
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.28, ease: easeOutExpo }}
              className="block text-4xl md:text-6xl font-black leading-[1.3] bg-gradient-to-l from-brand-200 via-emerald-300 to-amber-200 bg-clip-text text-transparent"
            >
              به سازمانی مدرن، مستند و داده‌محور
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: easeOutExpo }}
            className="max-w-2xl mx-auto text-sm md:text-base text-white/60 leading-8"
          >
            هر نقش، هر فرایند و هر شاخصِ باشگاه در یک سامانه واحد؛ با نقشه راه
            چهارفازی که عملیاتِ وابسته به حافظه افراد را به سیستم‌های قابل
            اندازه‌گیری و قابل آموزش تبدیل می‌کند.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: easeOutExpo }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-brand-500 hover:bg-brand-400 text-white font-black text-sm shadow-[0_10px_40px_-8px_rgba(45,148,113,0.7)] transition-all hover:shadow-[0_14px_50px_-6px_rgba(45,148,113,0.85)] hover:-translate-y-0.5"
            >
              ورود به داشبورد مدیریت
              <ArrowLeft className="w-4.5 h-4.5 transition-transform group-hover:-translate-x-1" />
            </Link>
            <a
              href="#phases"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white/85 font-bold text-sm backdrop-blur-sm transition-all hover:-translate-y-0.5"
            >
              <MousePointerClick className="w-4.5 h-4.5 text-brand-300" />
              تماشای سفر تحول
            </a>
          </motion.div>

          {/* نوار پیشرفت زنده تحول */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="max-w-md mx-auto pt-4"
          >
            <div className="flex items-center justify-between text-[11px] font-bold text-white/50 mb-2">
              <span>پیشرفت وزنی کل برنامه تحول (بر اساس شواهد)</span>
              <span className="text-brand-300 text-sm">
                {fa(progress)}٪
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1.6, delay: 0.9, ease: easeOutExpo }}
                className="h-full rounded-full bg-gradient-to-l from-brand-400 to-emerald-300"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* نوار آمار پایین هیرو */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.9, ease: easeOutExpo }}
        className="relative border-t border-white/8 bg-black/25 backdrop-blur-sm"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-x-reverse divide-white/8">
          {heroStats.map((stat) => (
            <div key={stat.label} className="px-6 py-6 text-center">
              <p className="text-3xl md:text-4xl font-black text-white">
                <Counter to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-[11px] md:text-xs text-white/45 mt-1.5 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
