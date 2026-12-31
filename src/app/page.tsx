import { actions } from "@/data/actions";
import { workflows } from "@/data/workflows";
import { roles } from "@/data/roles";
import { raciEntries } from "@/data/raci";
import { checklistItems } from "@/data/checklists";
import { calculateOverallProgress } from "@/lib/calculations";
import Hero from "@/components/landing/Hero";
import Problem from "@/components/landing/Problem";
import Phases from "@/components/landing/Phases";
import Journey from "@/components/landing/Journey";
import Routes from "@/components/landing/Routes";

export default function LandingPage() {
  const progress = calculateOverallProgress(actions);
  const initialCounts = {
    workflows: workflows.length,
    roles: roles.length,
    raci: raciEntries.length,
    checklists: checklistItems.length,
  };

  return (
    <div className="relative bg-[#050f0b] text-white overflow-x-hidden">
      <Hero progress={progress} initialCounts={initialCounts} />
      <Problem />
      <Phases />
      <Journey />
      <Routes />

      {/* Footer */}
      <footer className="relative border-t border-white/8 bg-black/40 backdrop-blur-sm py-12 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white/60">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
            پلتفرم مدیریت تحول باشگاه کوروش — نسخه ۱.۰ MVP
          </div>
          <p className="text-xs text-white/35 max-w-lg mx-auto leading-6">
            این سامانه به‌صورت داخلی برای مستندسازی، استانداردسازی و دیجیتالی‌سازی
            عملیات باشگاه طراحی شده است. تمام داده‌ها، نقش‌ها، ورکفلوها و اقدامات
            قابل ویرایش از داشبورد مدیریت هستند.
          </p>
          <p className="text-[11px] text-white/25 font-mono">
            Built with Next.js 16 · TypeScript · Tailwind CSS · React Flow · Motion
          </p>
        </div>
      </footer>
    </div>
  );
}
