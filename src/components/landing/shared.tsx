"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView } from "motion/react";

/** تبدیل ارقام لاتین به فارسی */
export function fa(value: number | string): string {
  return String(value).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

export const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** شمارنده انیمیشنی با ارقام فارسی که هنگام دیده‌شدن اجرا می‌شود */
export function Counter({
  to,
  suffix = "",
  duration = 1.6,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {fa(value)}
      {suffix}
    </span>
  );
}

/** ظهور نرم هنگام ورود به viewport */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: easeOutExpo }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** سرتیتر استاندارد بخش‌های لندینگ */
export function SectionHeading({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="max-w-2xl mx-auto text-center space-y-4 mb-14">
      <Reveal>
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wide px-3.5 py-1.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/25">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
          {kicker}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="text-3xl md:text-[2.6rem] font-black text-white leading-[1.35]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="text-sm md:text-base text-white/55 leading-8">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
