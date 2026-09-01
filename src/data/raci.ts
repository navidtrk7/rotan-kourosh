import type { RaciEntry } from "@/types";

export const raciEntries: RaciEntry[] = [
  // ==========================================
  // ۱. فروش، عضویت و تجربه عضو
  // ==========================================
  {
    processId: "RACI-S01",
    processName: "تعیین قیمت، پلن عضویت و سیاست تخفیف",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "A", EM: "R", OM: "I", MS: "C", FD: "I", HC: "C", CO: "I", FIN: "C", MKT: "C" },
  },
  {
    processId: "RACI-S02",
    processName: "تعیین تارگت ماهانه فروش و تمدید",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "A", OM: "I", MS: "R", FD: "C", HC: "I", CO: "I", FIN: "C", MKT: "C" },
  },
  {
    processId: "RACI-S03",
    processName: "تولید لید و اجرای کمپین جذب",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "A", OM: "I", MS: "C", FD: "I", HC: "I", CO: "I", FIN: "I", MKT: "R" },
  },
  {
    processId: "RACI-S04",
    processName: "پاسخ اولیه به تماس، پیام و مراجعه",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "I", OM: "A", MS: "C", FD: "R", HC: "I", CO: "I", FIN: "I", MKT: "I" },
  },
  {
    processId: "RACI-S05",
    processName: "پیگیری لید و رزرو بازدید",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "I", OM: "I", MS: "A", FD: "R", HC: "I", CO: "I", FIN: "I", MKT: "C" },
  },
  {
    processId: "RACI-S06",
    processName: "تور باشگاه و نیازسنجی مشتری",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "I", OM: "I", MS: "A", FD: "C", HC: "C", CO: "I", FIN: "I", MKT: "I" },
  },
  {
    processId: "RACI-S07",
    processName: "فروش اشتراک و انعقاد قرارداد",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "I", OM: "I", MS: "A", FD: "R", HC: "I", CO: "I", FIN: "C", MKT: "I" },
  },
  {
    processId: "RACI-S08",
    processName: "دریافت وجه و ثبت تراکنش",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "I", OM: "I", MS: "C", FD: "R", HC: "I", CO: "I", FIN: "A", MKT: "I" },
  },
  {
    processId: "RACI-S09",
    processName: "فعالسازی عضویت و دسترسی عضو",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "I", OM: "A", MS: "C", FD: "R", HC: "I", CO: "I", FIN: "I", MKT: "I" },
  },
  {
    processId: "RACI-S10",
    processName: "جلسه معارفه و آشنایی عضو جدید",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "I", OM: "C", MS: "A", FD: "R", HC: "C", CO: "C", FIN: "I", MKT: "I" },
  },
  {
    processId: "RACI-S11",
    processName: "پیگیری اعضای کم‌مراجعه یا غیرفعال",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "I", OM: "I", MS: "A", FD: "C", HC: "C", CO: "I", FIN: "I", MKT: "C" },
  },
  {
    processId: "RACI-S12",
    processName: "تمدید عضویت و بازیابی عضو ریزشی",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "I", OM: "I", MS: "A", FD: "R", HC: "I", CO: "I", FIN: "C", MKT: "C" },
  },
  {
    processId: "RACI-S13",
    processName: "رسیدگی اولیه به شکایت عضو",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "I", OM: "A", MS: "C", FD: "R", HC: "C", CO: "C", FIN: "I", MKT: "I" },
  },
  {
    processId: "RACI-S14",
    processName: "رسیدگی به شکایت مهم یا جبران خدمت",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "A", OM: "R", MS: "C", FD: "I", HC: "C", CO: "I", FIN: "C", MKT: "I" },
  },
  {
    processId: "RACI-S15",
    processName: "سنجش رضایت و NPS اعضا",
    category: "فروش، عضویت و تجربه عضو",
    assignments: { BO: "I", EM: "A", OM: "C", MS: "R", FD: "C", HC: "C", CO: "I", FIN: "I", MKT: "C" },
  },

  // ==========================================
  // ۲. خدمات تمرینی و کیفیت فنی
  // ==========================================
  {
    processId: "RACI-T01",
    processName: "تعریف سبد خدمات تمرینی و کلاس‌ها",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "A", EM: "R", OM: "C", MS: "C", FD: "I", HC: "C", CO: "I", MC: "C", FIN: "C" },
  },
  {
    processId: "RACI-T02",
    processName: "تدوین استاندارد فنی و ایمنی تمرین",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "I", EM: "A", OM: "C", MS: "I", FD: "I", HC: "R", CO: "C", MC: "C", FIN: "I" },
  },
  {
    processId: "RACI-T03",
    processName: "جذب، ارزیابی و انتخاب مربی",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "I", EM: "A", OM: "C", MS: "I", FD: "I", HC: "R", CO: "C", MC: "C", FIN: "I" },
  },
  {
    processId: "RACI-T04",
    processName: "طراحی برنامه شیفت مربیان",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "I", EM: "A", OM: "C", MS: "I", FD: "I", HC: "R", CO: "C", MC: "C", FIN: "I" },
  },
  {
    processId: "RACI-T05",
    processName: "ارزیابی اولیه بدنی و تعیین هدف تمرینی",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "I", EM: "I", OM: "I", MS: "I", FD: "C", HC: "A", CO: "R", MC: "I", FIN: "I" },
  },
  {
    processId: "RACI-T06",
    processName: "طراحی و به‌روزرسانی برنامه تمرینی",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "I", EM: "I", OM: "I", MS: "I", FD: "I", HC: "A", CO: "R", MC: "I", FIN: "I" },
  },
  {
    processId: "RACI-T07",
    processName: "اجرای تمرین خصوصی (PT)",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "I", EM: "I", OM: "I", MS: "I", FD: "I", HC: "A", CO: "R", MC: "I", FIN: "I" },
  },
  {
    processId: "RACI-T08",
    processName: "اجرای کلاس گروهی",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "I", EM: "I", OM: "C", MS: "I", FD: "C", HC: "A", CO: "C", MC: "R", FIN: "I" },
  },
  {
    processId: "RACI-T09",
    processName: "رزرو PT، کلاس و مدیریت ظرفیت",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "I", EM: "I", OM: "A", MS: "C", FD: "R", HC: "C", CO: "C", MC: "C", FIN: "I" },
  },
  {
    processId: "RACI-T10",
    processName: "ثبت جلسات، حضور و پیشرفت عضو",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "I", EM: "I", OM: "I", MS: "I", FD: "C", HC: "A", CO: "R", MC: "R", FIN: "I" },
  },
  {
    processId: "RACI-T11",
    processName: "کنترل کیفیت مربیان و بازخورد به آنان",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "I", EM: "A", OM: "I", MS: "I", FD: "I", HC: "R", CO: "C", MC: "C", FIN: "I" },
  },
  {
    processId: "RACI-T12",
    processName: "فروش و تمدید بسته PT",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "I", EM: "I", OM: "I", MS: "A", FD: "C", HC: "C", CO: "R", MC: "I", FIN: "C" },
  },
  {
    processId: "RACI-T13",
    processName: "تأیید پرداخت کمیسیون مربیان",
    category: "خدمات تمرینی و کیفیت فنی",
    assignments: { BO: "I", EM: "A", OM: "I", MS: "C", FD: "I", HC: "C", CO: "R", MC: "R", FIN: "C" },
  },

  // ==========================================
  // ۳. عملیات، ایمنی و پشتیبانی
  // ==========================================
  {
    processId: "RACI-O01",
    processName: "بازگشایی روزانه باشگاه",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "I", EM: "I", OM: "A", FD: "R", HC: "C", MNT: "C", CLS: "R", SEC: "C", FIN: "I" },
  },
  {
    processId: "RACI-O02",
    processName: "بستن باشگاه و تحویل شیفت",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "I", EM: "I", OM: "A", FD: "R", HC: "C", MNT: "C", CLS: "R", SEC: "C", FIN: "I" },
  },
  {
    processId: "RACI-O03",
    processName: "کنترل ورود و خروج اعضا",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "I", EM: "I", OM: "A", FD: "R", HC: "I", MNT: "I", CLS: "I", SEC: "R", FIN: "I" },
  },
  {
    processId: "RACI-O04",
    processName: "نظافت سالن، رختکن و سرویس‌ها",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "I", EM: "I", OM: "A", FD: "C", HC: "I", MNT: "I", CLS: "R", SEC: "I", FIN: "I" },
  },
  {
    processId: "RACI-O05",
    processName: "کنترل مواد مصرفی و لاندری",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "I", EM: "I", OM: "A", FD: "C", HC: "I", MNT: "I", CLS: "R", SEC: "I", FIN: "C" },
  },
  {
    processId: "RACI-O06",
    processName: "بازرسی روزانه تجهیزات",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "I", EM: "I", OM: "A", FD: "I", HC: "C", MNT: "R", CLS: "I", SEC: "I", FIN: "I" },
  },
  {
    processId: "RACI-O07",
    processName: "ثبت خرابی و خارج کردن تجهیز از سرویس",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "I", EM: "I", OM: "A", FD: "R", HC: "C", MNT: "R", CLS: "I", SEC: "I", FIN: "I" },
  },
  {
    processId: "RACI-O08",
    processName: "تعمیرات پیشگیرانه و تعمیرات اضطراری",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "I", EM: "A", OM: "R", FD: "I", HC: "C", MNT: "R", CLS: "I", SEC: "I", FIN: "C" },
  },
  {
    processId: "RACI-O09",
    processName: "تأیید خرید تجهیز یا تعمیرات عمده",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "A", EM: "R", OM: "C", FD: "I", HC: "C", MNT: "C", CLS: "I", SEC: "I", FIN: "C" },
  },
  {
    processId: "RACI-O10",
    processName: "ثبت حادثه، آسیب یا رخداد ایمنی",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "I", EM: "A", OM: "R", FD: "R", HC: "R", MNT: "C", CLS: "I", SEC: "C", FIN: "I" },
  },
  {
    processId: "RACI-O11",
    processName: "واکنش به حادثه و کمک‌های اولیه",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "I", EM: "A", OM: "R", FD: "C", HC: "R", MNT: "C", CLS: "I", SEC: "C", FIN: "I" },
  },
  {
    processId: "RACI-O12",
    processName: "کنترل صندوق و بستن مالی روزانه",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "I", EM: "A", OM: "C", FD: "R", HC: "I", MNT: "I", CLS: "I", SEC: "I", FIN: "R" },
  },
  {
    processId: "RACI-O13",
    processName: "گزارش مالی ماهانه و سود عملیاتی",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "I", EM: "A", OM: "I", FD: "C", HC: "I", MNT: "I", CLS: "I", SEC: "I", FIN: "R" },
  },
  {
    processId: "RACI-O14",
    processName: "کنترل حریم خصوصی اطلاعات اعضا",
    category: "عملیات، ایمنی و پشتیبانی",
    assignments: { BO: "A", EM: "R", OM: "C", FD: "C", HC: "R", MNT: "C", CLS: "I", SEC: "I", FIN: "C" },
  },
];
