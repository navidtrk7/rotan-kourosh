"use client";

import {
  BookX,
  FileWarning,
 MicOff,
  Calculator,
  LineChart,
  KeyRound,
  ArrowDown,
} from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const problems = [
  {
    icon: BookX,
    problem: "ساختار سازمانی مکتوب و مصوب وجود ندارد؛ شرح وظایف شفاهی و مبهم است",
    target: "چارت سازمانی مصوب با شرح وظایف مکتوب برای هر ۱۳ نقش",
    impact: "کاهش تداخل وظایف و افزایش پاسخگویی",
  },
  {
    icon: FileWarning,
    problem: "فرایندهای کاری مستند نیستند؛ عملیات به حافظه افراد وابسته است",
    target: "۲۴ ورکفلوی مستند با ورودی، خروجی، مسئول و SLA",
    impact: "استقلال فرایند از فرد و آموزش سریع نیروی جدید",
  },
  {
    icon: MicOff,
    problem: "مسئولیت‌ها مشخص نیست؛ «این کار من نیست» جمله تکراری جلسات است",
    target: "ماتریس RACI کامل برای تمام فرایندها",
    impact: "شفافیت مسئولیت و حذف سرزنش متقابل",
  },
  {
    icon: KeyRound,
    problem: "لیدها ثبت نمی‌شوند؛ اطلاعات تماس در دفترچه‌های کاغذی گم می‌شود",
    target: "فرم ثبت لید استاندارد + آموزش فروش مشاوره‌ای",
    impact: "رشد نرخ تبدیل لید از ۲۰٪ به ۴۰٪",
  },
  {
    icon: Calculator,
    problem: "حسابداری دستی با دفتر کاغذی؛ مغایرت مالی مکرر",
    target: "نرم‌افزار حسابداری با ثبت خودکار تراکنش‌ها",
    impact: "حذف مغایرت مالی و شفافیت کامل صندوق",
  },
  {
    icon: LineChart,
    problem: "گزارش‌دهی دستی و زمان‌بر؛ تصمیم‌ها بر مبنای حدس گرفته می‌شود",
    target: "داشبورد آنلاین با داده‌های زنده هر واحد",
    impact: "تصمیم‌گیری مبتنی بر داده برای مدیر اجرایی و مالک",
  },
];

export default function Problem() {
  return (
    <section id="why" className="relative py-24 md:py-32 px-6">
      <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(220,38,38,0.05),transparent)] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          kicker="نقطه صفر — وضعیت As-Is"
          title={
            <>
              چرا تحول؟ جایی که{" "}
              <span className="text-red-300">۱۲ شکافِ شناسایی‌شده</span> از آن
              شروع می‌شود
            </>
          }
          description="پیش از هر راه‌حلی، واقعیتِ امروز باشگاه مکتوب شد: مصاحبه‌ها، ممیزی عملیات و مغایرت‌گیری‌ها به ۱۲ شکاف بحرانی رسید که شش نمونه اصلیِ آن پایین‌است."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((item, i) => (
            <Reveal key={item.problem} delay={i * 0.07}>
              <div className="group h-full rounded-3xl border border-white/8 bg-white/[0.03] hover:bg-white/[0.05] backdrop-blur-sm p-6 space-y-4 transition-colors duration-300">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-red-300" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-white/20 group-hover:text-white/35 transition-colors">
                    GAP-{String(i + 1).padStart(3, "0")}
                  </span>
                </div>

                <p className="text-sm font-bold text-white/85 leading-7 min-h-[3.5rem]">
                  {item.problem}
                </p>

                <div className="flex items-center gap-2 text-red-300/70">
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-bold tracking-wide">
                    وضعیت هدف (To-Be)
                  </span>
                </div>

                <p className="text-sm text-brand-200 font-bold leading-7">
                  {item.target}
                </p>

                <div className="pt-3 border-t border-white/8 text-[11px] text-white/40">
                  <span className="font-bold text-amber-200/70">اثر موردانتظار: </span>
                  {item.impact}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
