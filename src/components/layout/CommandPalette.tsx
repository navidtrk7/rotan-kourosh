"use client";

import { useEffect, useCallback, useState, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useAppStore } from "@/lib/store";

const staticPageItems = [
  { label: "صفحه معرفی (لندینگ)", href: "/", category: "صفحات" },
  { label: "داشبورد", href: "/dashboard", category: "صفحات" },
  { label: "چارت سازمانی", href: "/org-chart", category: "صفحات" },
  { label: "نقش‌ها", href: "/roles", category: "صفحات" },
  { label: "ماتریس RACI", href: "/raci", category: "صفحات" },
  { label: "ورکفلوها", href: "/workflows", category: "صفحات" },
  { label: "معماری فرایندها", href: "/process-map", category: "صفحات" },
  { label: "چکلیست‌ها", href: "/checklists", category: "صفحات" },
  { label: "نقشه راه تحول", href: "/transformation", category: "صفحات" },
  { label: "اقدامات تحول", href: "/actions", category: "صفحات" },
  { label: "شاخص‌های عملکرد", href: "/kpi", category: "صفحات" },
];

export default function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen, roles, workflows, actions } = useAppStore();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const searchItems = useMemo(() => {
    const roleItems = roles.map((r) => ({
      label: `${r.title} (${r.code})`,
      href: `/roles/${r.id}`,
      category: "نقش‌ها",
    }));
    const workflowItems = workflows.map((w) => ({
      label: `${w.id} — ${w.title}`,
      href: `/workflows/${w.id}`,
      category: "ورکفلوها",
    }));
    const actionItems = actions.map((a) => ({
      label: `${a.id} — ${a.title}`,
      href: `/actions`,
      category: "اقدامات",
    }));
    return [...staticPageItems, ...roleItems, ...workflowItems, ...actionItems];
  }, [roles, workflows, actions]);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery
    ? searchItems.filter(
        (item) =>
          item.label.toLowerCase().includes(normalizedQuery) ||
          item.category.toLowerCase().includes(normalizedQuery)
      )
    : searchItems;

  const close = useCallback(() => {
    setCommandPaletteOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, [setCommandPaletteOpen]);

  const navigate = useCallback(
    (href: string) => {
      router.push(href);
      close();
    },
    [router, close]
  );

  useEffect(() => {
    if (commandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [commandPaletteOpen]);

  useEffect(() => {
    if (!commandPaletteOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === "Enter" && filtered[selectedIndex]) {
        navigate(filtered[selectedIndex].href);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [commandPaletteOpen, filtered, selectedIndex, close, navigate]);

  if (!commandPaletteOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      <div className="fixed inset-0 bg-black/40" onClick={close} aria-hidden="true" />
      <div
        className="relative w-full max-w-lg bg-white dark:bg-surface-800 rounded-xl shadow-2xl border border-surface-200 dark:border-surface-700 overflow-hidden"
        role="dialog"
        aria-label="جستجوی سراسری"
      >
        <div className="flex items-center gap-2 px-4 border-b border-surface-200 dark:border-surface-700">
          <Search className="w-5 h-5 text-surface-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="جستجوی صفحات، نقش‌ها و ورکفلوها..."
            className="flex-1 py-3.5 bg-transparent text-sm outline-none placeholder:text-surface-400"
          />
          <button onClick={close} className="p-1 hover:bg-surface-100 dark:hover:bg-surface-700 rounded" aria-label="بستن">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 && (
            <p className="text-center text-sm text-surface-400 py-8">نتیجه‌ای یافت نشد</p>
          )}
          {filtered.map((item, i) => (
            <button
              key={`${item.category}-${item.href}-${i}`}
              className={`w-full text-right px-3 py-2.5 rounded-lg text-sm transition-colors ${
                i === selectedIndex
                  ? "bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-400"
                  : "hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-700 dark:text-surface-300"
              }`}
              onClick={() => navigate(item.href)}
              onMouseEnter={() => setSelectedIndex(i)}
            >
              <span className="font-medium">{item.label}</span>
              <span className="text-surface-400 text-xs mr-2">— {item.category}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
