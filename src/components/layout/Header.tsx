"use client";

import { Menu, Search, Sun, Moon, ChevronDown } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useEffect } from "react";

const personaLabels: Record<string, string> = {
  executive: "مدیر ارشد",
  manager: "مدیر واحد",
  employee: "کارمند",
};

export default function Header() {
  const {
    persona,
    setPersona,
    toggleSidebar,
    darkMode,
    toggleDarkMode,
    setCommandPaletteOpen,
  } = useAppStore();

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen(true);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setCommandPaletteOpen]);

  return (
    <header className="sticky top-0 z-20 h-16 bg-white/80 dark:bg-surface-800/80 backdrop-blur-md border-b border-surface-200 dark:border-surface-700 px-4 flex items-center gap-3">
      {/* Mobile menu button */}
      <button
        className="lg:hidden p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700"
        onClick={toggleSidebar}
        aria-label="باز کردن منو"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Search button */}
      <button
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-200 text-sm hover:bg-surface-200 dark:hover:bg-surface-600 transition-colors flex-1 max-w-md"
        onClick={() => setCommandPaletteOpen(true)}
        aria-label="جستجو"
      >
        <Search className="w-4 h-4 text-surface-500 dark:text-surface-300" />
        <span className="hidden sm:inline">جستجو...</span>
        <kbd className="hidden sm:inline-flex items-center gap-0.5 mr-auto text-[11px] bg-surface-200 dark:bg-surface-600 px-1.5 py-0.5 rounded text-surface-700 dark:text-surface-200">
          <span>⌘</span>
          <span>K</span>
        </kbd>
      </button>

      <div className="mr-auto flex items-center gap-2">
        {/* Dark mode toggle */}
        <button
          className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
          onClick={toggleDarkMode}
          aria-label={darkMode ? "حالت روشن" : "حالت تاریک"}
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-amber-400" />
          ) : (
            <Moon className="w-5 h-5 text-surface-600" />
          )}
        </button>

        {/* Role Switcher */}
        <div className="relative">
          <select
            value={persona}
            onChange={(e) => setPersona(e.target.value as "executive" | "manager" | "employee")}
            className="appearance-none bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-400 text-sm font-medium px-3 py-2 pl-8 rounded-lg border border-brand-200 dark:border-brand-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500"
            aria-label="تغییر نقش کاربری"
          >
            <option value="executive">👤 {personaLabels.executive}</option>
            <option value="manager">👤 {personaLabels.manager}</option>
            <option value="employee">👤 {personaLabels.employee}</option>
          </select>
          <ChevronDown className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-500 pointer-events-none" />
        </div>
      </div>
    </header>
  );
}
