import type { ChecklistItem } from "@/types";

export const checklistItems: ChecklistItem[] = [
  // === بازگشایی ===
  { id: "CL-001", section: "opening", label: "بررسی قفل‌ها و درب‌های ورودی", riskLevel: "high" },
  { id: "CL-002", section: "opening", label: "روشن‌کردن سیستم تهویه و روشنایی", riskLevel: "medium" },
  { id: "CL-003", section: "opening", label: "بازرسی سرویس‌های بهداشتی", riskLevel: "high" },
  { id: "CL-004", section: "opening", label: "بررسی وضعیت تجهیزات ورزشی", riskLevel: "critical" },
  { id: "CL-005", section: "opening", label: "آماده‌سازی میز پذیرش و سیستم", riskLevel: "medium" },
  { id: "CL-006", section: "opening", label: "بررسی دمای سالن و تنظیم کولر/بخاری", riskLevel: "medium" },
  { id: "CL-007", section: "opening", label: "بررسی موجودی حوله و ملزومات", riskLevel: "low" },
  { id: "CL-008", section: "opening", label: "بررسی دوربین‌های مداربسته", riskLevel: "critical" },

  // === حین شیفت ===
  { id: "CL-009", section: "during-shift", label: "نظافت سریع سالن هر ۲ ساعت", riskLevel: "medium" },
  { id: "CL-010", section: "during-shift", label: "ضدعفونی دستگاه‌های پرتردد", riskLevel: "high" },
  { id: "CL-011", section: "during-shift", label: "بررسی آبخوری و آب‌سردکن", riskLevel: "medium" },
  { id: "CL-012", section: "during-shift", label: "کنترل رعایت قوانین توسط اعضا", riskLevel: "low" },
  { id: "CL-013", section: "during-shift", label: "بررسی صدای غیرعادی تجهیزات", riskLevel: "critical" },
  { id: "CL-014", section: "during-shift", label: "پاسخگویی به سؤالات و شکایات", riskLevel: "medium" },

  // === بستن ===
  { id: "CL-015", section: "closing", label: "اطمینان از خروج همه اعضا", riskLevel: "critical" },
  { id: "CL-016", section: "closing", label: "خاموش‌کردن تمام دستگاه‌های ورزشی", riskLevel: "high" },
  { id: "CL-017", section: "closing", label: "شمارش و تحویل صندوق", riskLevel: "critical" },
  { id: "CL-018", section: "closing", label: "نظافت نهایی رختکن و دوش", riskLevel: "high" },
  { id: "CL-019", section: "closing", label: "بررسی خاموشی چراغ‌ها و تهویه", riskLevel: "medium" },
  { id: "CL-020", section: "closing", label: "قفل تمام درب‌ها و پنجره‌ها", riskLevel: "critical" },
  { id: "CL-021", section: "closing", label: "فعال‌کردن سیستم دزدگیر", riskLevel: "critical" },

  // === هفتگی ===
  { id: "CL-022", section: "weekly", label: "سرویس کامل تجهیزات ورزشی", riskLevel: "high" },
  { id: "CL-023", section: "weekly", label: "بازرسی کپسول‌های آتش‌نشانی", riskLevel: "critical" },
  { id: "CL-024", section: "weekly", label: "شست‌وشوی عمقی سالن و رختکن", riskLevel: "medium" },
  { id: "CL-025", section: "weekly", label: "بررسی انبار و سفارش ملزومات", riskLevel: "low" },
  { id: "CL-026", section: "weekly", label: "گزارش هفتگی به مدیر عملیات", riskLevel: "medium" },
  { id: "CL-027", section: "weekly", label: "بررسی و بازنگری برنامه شیفت", riskLevel: "low" },
];
