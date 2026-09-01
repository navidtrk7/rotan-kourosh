"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Pause,
  Play,
  ChevronsLeft,
  ChevronsRight,
  Timer,
  UserRound,
  GitBranch,
} from "lucide-react";
import { workflows } from "@/data/workflows";
import { roles } from "@/data/roles";
import { getRiskLabel } from "@/lib/calculations";
import { fa, Reveal, SectionHeading, easeOutExpo } from "./shared";

const JOURNEY_IDS = ["OW-01", "OW-02", "OW-03", "OW-04", "OW-05"] as const;

const stageNarratives: Record<string, { story: string; note?: string }> = {
  "OW-01": {
    story:
      "سارا تبلیغ اینستاگرام باشگاه را می‌بیند و فرم آنلاین را پر می‌کند. اطلاعات او همین لحظه در CRM ثبت و منشأ جذب (دیجیتال) روی پروفایل مهر می‌خورد.",
    note: "در وضعیت سنتی، شماره‌ها در دفترچه کاغذی گم می‌شد و کیفیت لید تفکیک نمی‌شد.",
  },
  "OW-02": {
    story:
      "۹۰ دقیقه بعد — بسیار زودتر از مهلت SLA دو ساعت — کارشناس فروش تماس می‌گیرد، نیازسنجی اولیه انجام می‌شود و وقت بازدید فردا ساعت ۱۷ در تقویم باشگاه رزرو و با پیامک تأیید می‌شود.",
    note: "اگر متقاضی هنوز آماده نباشد، یادآور پیگیری در تقویم ثبت می‌شود (مسیر استثنای کنترل‌شده).",
  },
  "OW-03": {
    story:
      "تور اختصاصی سالن، جلسه نیازسنجی هدف‌گذاری و پیشنهاد صادقانه پلن مناسب. تخفیف فقط از جدول مصوب اعمال می‌شود و قرارداد عضویت امضا می‌گردد.",
    note: "نقطه کنترل: بازبینی قوانین انصراف و تعهدات پیش از امضا.",
  },
  "OW-04": {
    story:
      "پذیرش مبلغ قرارداد را با مصوبه تطبیق می‌دهد، تراکنش از کارتخوان رسمی انجام می‌شود، سند مالی ثبت و در لحظه، کارت تردد سارا روی گیت فعال می‌شود.",
    note: "ممنوعیت مطلق دریافت وجه شخصی توسط پرسنل خارج از سامانه.",
  },
  "OW-05": {
    story:
      "پیامک خوشامدگویی سیستمی، تکمیل فرم سوابق پزشکی و تعهدنامه، جلسه معارفه با سرمربی و ارزیابی اولیه؛ سپس جلسه پیگیری روز هفتم در تقویم رزرو می‌شود.",
    note: "هدف: حضور حداقل ۸۵٪ در هفته اول و تکمیل ۱۰۰٪ پرونده سلامت.",
  },
};

const STAGE_INTERVAL = 5200;

export default function Journey() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  const stages = useMemo(
    () =>
      JOURNEY_IDS.map((id) => {
        const wf = workflows.find((w) => w.id === id);
        const owner = roles.find((r) => r.id === wf?.ownerRoleId);
        const slaStep = wf?.steps.find((s) => s.sla);
        return {
          wf,
          ownerTitle: owner?.title ?? "",
          ownerCode: owner?.code ?? "",
          sla: slaStep?.sla,
          narrative: stageNarratives[id] ?? { story: wf?.purpose ?? "" },
        };
      }),
    []
  );

  const current = stages[active];
  const wf = current.wf;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(
      () => setActive((a) => (a + 1) % stages.length),
      STAGE_INTERVAL
    );
    return () => clearTimeout(t);
  }, [playing, active, stages.length]);

  if (!wf) return null;

  return (
    <section id="journey" className="relative py-24 md:py-32 px-6">
      <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_30%,rgba(132,204,22,0.05),transparent)] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          kicker="شبیه‌سازی زنده — موتور درآمد"
          title={
            <>
              سفر یک عضو؛ از اولین کلیک تا{" "}
              <span className="bg-gradient-to-l from-lime-200 to-emerald-300 bg-clip-text text-transparent">
                تردد در گیت
              </span>
            </>
          }
          description="زنجیره پنج‌ورکفلوی «عضو و درآمد» که ستون فروش باشگاه است؛ به‌صورت خودکار در حال پخش. روی هر ایستگاه کلیک کنید یا پخش را متوقف کنید."
        />

        {/* ریل ایستگاه‌ها */}
        <Reveal>
          <div className="relative mb-10">
            <div className="absolute top-1/2 right-0 left-0 h-[2px] bg-white/10 -translate-y-1/2" />
            <motion.div
              className="absolute top-1/2 right-0 h-[2px] -translate-y-1/2 bg-gradient-to-l from-brand-300 to-emerald-400"
              animate={{
                width: `${((active + 1) / stages.length) * 100}%`,
              }}
              transition={{ duration: 0.7, ease: easeOutExpo }}
            />
            <div className="relative grid grid-cols-5 gap-2">
              {stages.map((stage, i) => {
                const isActive = i === active;
                const isPast = i < active;
                return (
                  <button
                    key={stage.wf?.id}
                    onClick={() => {
                      setActive(i);
                      setPlaying(false);
                    }}
                    className="flex flex-col items-center gap-3 group focus:outline-none"
                    aria-label={stage.wf?.title}
                  >
                    <span
                      className={`relative flex items-center justify-center w-12 h-12 rounded-2xl border-2 font-mono font-black text-[11px] transition-all duration-500 ${
                        isActive
                          ? "bg-brand-500 border-brand-300 text-white scale-110 shadow-[0_0_30px_rgba(45,148,113,0.65)]"
                          : isPast
                          ? "bg-brand-500/25 border-brand-400/50 text-brand-200"
                          : "bg-white/[0.04] border-white/15 text-white/40 group-hover:border-white/35 group-hover:text-white/70"
                      }`}
                    >
                      {stage.wf?.id}
                      {isActive && (
                        <motion.span
                          className="absolute inset-0 rounded-2xl border-2 border-brand-300"
                          animate={{ scale: [1, 1.35], opacity: [0.9, 0] }}
                          transition={{
                            duration: 1.6,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                        />
                      )}
                    </span>
                    <span
                      className={`hidden sm:block text-[10px] md:text-[11px] font-bold leading-4 text-center transition-colors ${
                        isActive ? "text-white" : "text-white/40 group-hover:text-white/65"
                      }`}
                    >
                      {stage.wf?.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* پنل روایت فعلی */}
        <Reveal delay={0.1}>
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm overflow-hidden min-h-[22rem]">
            {/* نوار پیشرفت زمانی مرحله */}
            <div className="h-1 bg-white/8">
              {playing && (
                <motion.div
                  key={active}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: STAGE_INTERVAL / 1000, ease: "linear" }}
                  className="h-full bg-gradient-to-l from-amber-300 to-brand-400"
                />
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: -34 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 34 }}
                transition={{ duration: 0.45, ease: easeOutExpo }}
                className="p-7 md:p-10 grid grid-cols-1 lg:grid-cols-5 gap-8"
              >
                {/* روایت داستانی */}
                <div className="lg:col-span-3 space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-brand-500/15 border border-brand-400/25 text-brand-200 text-[11px] font-mono font-black">
                      {wf.id}
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-red-500/10 border border-red-400/20 text-red-200 text-[10px] font-bold">
                      ریسک {getRiskLabel(wf.riskLevel)}
                    </span>
                    {current.sla && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-amber-400/10 border border-amber-300/20 text-amber-200 text-[10px] font-bold">
                        <Timer className="w-3 h-3" />
                        SLA {current.sla}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/60 text-[10px] font-bold">
                      <UserRound className="w-3 h-3" />
                      {current.ownerTitle}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-white leading-snug">
                    {wf.title}
                  </h3>

                  <p className="text-sm md:text-[15px] text-white/70 leading-9">
                    {current.narrative.story}
                  </p>

                  {current.narrative.note && (
                    <p className="text-xs text-white/45 leading-7 border-r-2 border-amber-300/40 pr-4">
                      {current.narrative.note}
                    </p>
                  )}

                  <Link
                    href={`/workflows/${wf.id}`}
                    className="group inline-flex items-center gap-2 text-sm font-black text-brand-300 hover:text-brand-200 transition-colors"
                  >
                    <GitBranch className="w-4 h-4" />
                    مشاهده دیاگرام کامل این ورکفلو
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  </Link>
                </div>

                {/* مشخصات فنی فرایند */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="rounded-2xl bg-black/25 border border-white/8 p-5 space-y-3">
                    <p className="text-[10px] font-bold text-white/35 tracking-wide">
                      کارت فرایند
                    </p>
                    <div className="space-y-3 text-xs">
                      <div>
                        <span className="text-white/40 block mb-1">محرک آغاز:</span>
                        <span className="font-bold text-white/80 leading-6">
                          {wf.trigger}
                        </span>
                      </div>
                      <div>
                        <span className="text-white/40 block mb-1">خروجی نهایی:</span>
                        <span className="font-bold text-white/80 leading-6">
                          {wf.finalOutput}
                        </span>
                      </div>
                      <div>
                        <span className="text-white/40 block mb-1">
                          بلوغ فرایندی فعلی:
                        </span>
                        <div className="flex items-center gap-2.5">
                          <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${wf.maturityScore}%` }}
                              transition={{ duration: 1, ease: easeOutExpo }}
                              className="h-full rounded-full bg-gradient-to-l from-brand-400 to-emerald-300"
                            />
                          </div>
                          <span className="font-black text-brand-200 text-sm tabular-nums">
                            {fa(wf.maturityScore)}٪
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-black/25 border border-white/8 p-5">
                    <p className="text-[10px] font-bold text-white/35 tracking-wide mb-3">
                      {fa(wf.steps.length)} مرحله اجرایی
                    </p>
                    <ol className="space-y-2">
                      {wf.steps.slice(0, 4).map((step) => {
                        const role = roles.find(
                          (r) => r.id === step.ownerRoleId
                        );
                        return (
                          <li
                            key={step.id}
                            className="flex items-center gap-2.5 text-[11px]"
                          >
                            <span className="w-5 h-5 rounded-full bg-brand-500/20 text-brand-200 font-black text-[9px] flex items-center justify-center flex-shrink-0 tabular-nums">
                              {fa(step.order + 1)}
                            </span>
                            <span className="text-white/70 font-medium leading-5 flex-1">
                              {step.title}
                            </span>
                            <span className="text-white/30 font-mono text-[9px] flex-shrink-0">
                              {role?.code}
                            </span>
                          </li>
                        );
                      })}
                      {wf.steps.length > 4 && (
                        <li className="text-[10px] text-white/35 font-bold pr-7">
                          + {fa(wf.steps.length - 4)} مرحله دیگر…
                        </li>
                      )}
                    </ol>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* کنترل‌های پخش */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            onClick={() =>
              setActive((a) => (a - 1 + stages.length) % stages.length)
            }
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="مرحله قبل"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-white text-xs font-black transition-colors shadow-lg"
          >
            {playing ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                توقف شبیه‌سازی
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                ادامه شبیه‌سازی
              </>
            )}
          </button>
          <button
            onClick={() => setActive((a) => (a + 1) % stages.length)}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="مرحله بعد"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-mono font-bold text-white/35 tabular-nums">
            {fa(active + 1)} / {fa(stages.length)}
          </span>
        </div>
      </div>
    </section>
  );
}
