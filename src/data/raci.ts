import type { RaciEntry } from "@/types";

export const raciEntries: RaciEntry[] = [
  // === فروش و عضویت ===
  {
    processId: "OW-01",
    processName: "جذب لید و مشاوره اولیه",
    category: "فروش و عضویت",
    assignments: { BO: null, EM: "I", OM: null, MS: "A", HC: null, CO: null, MC: null, FD: "R", FIN: null, MKT: "C", MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-02",
    processName: "فروش عضویت",
    category: "فروش و عضویت",
    assignments: { BO: null, EM: "I", OM: null, MS: "A", HC: null, CO: null, MC: null, FD: "R", FIN: "R", MKT: null, MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-03",
    processName: "آنبوردینگ عضو جدید",
    category: "فروش و عضویت",
    assignments: { BO: null, EM: "I", OM: null, MS: "A", HC: "R", CO: null, MC: null, FD: "R", FIN: null, MKT: null, MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-04",
    processName: "فروش و ارائه PT",
    category: "فروش و عضویت",
    assignments: { BO: null, EM: "I", OM: null, MS: "A", HC: "R", CO: "R", MC: null, FD: "C", FIN: "I", MKT: null, MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-05",
    processName: "کلاس گروهی",
    category: "فروش و عضویت",
    assignments: { BO: null, EM: null, OM: null, MS: "C", HC: "A", CO: null, MC: "R", FD: "R", FIN: null, MKT: null, MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-06",
    processName: "تمدید عضویت",
    category: "فروش و عضویت",
    assignments: { BO: null, EM: "I", OM: null, MS: "A", HC: null, CO: null, MC: null, FD: "R", FIN: "I", MKT: "C", MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-07",
    processName: "بازاریابی و تبلیغات",
    category: "فروش و عضویت",
    assignments: { BO: "I", EM: "C", OM: null, MS: "C", HC: null, CO: null, MC: null, FD: null, FIN: "I", MKT: "A", MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-08",
    processName: "برنامه ارجاع",
    category: "فروش و عضویت",
    assignments: { BO: null, EM: "I", OM: null, MS: "R", HC: null, CO: null, MC: null, FD: "R", FIN: null, MKT: "A", MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-09",
    processName: "رسیدگی به شکایات اعضا",
    category: "فروش و عضویت",
    assignments: { BO: null, EM: "I", OM: "A", MS: "C", HC: null, CO: null, MC: null, FD: "R", FIN: null, MKT: null, MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-10",
    processName: "نظرسنجی رضایت",
    category: "فروش و عضویت",
    assignments: { BO: "I", EM: "C", OM: null, MS: "A", HC: null, CO: null, MC: null, FD: "R", FIN: null, MKT: null, MNT: null, CLS: null, SEC: null },
  },

  // === عملیات روزانه ===
  {
    processId: "OW-11",
    processName: "بازگشایی روزانه",
    category: "عملیات روزانه",
    assignments: { BO: null, EM: "I", OM: "A", MS: null, HC: null, CO: null, MC: null, FD: "R", FIN: null, MKT: null, MNT: "R", CLS: "R", SEC: "R" },
  },
  {
    processId: "OW-12",
    processName: "مدیریت شیفت",
    category: "عملیات روزانه",
    assignments: { BO: null, EM: "I", OM: "A", MS: null, HC: "C", CO: null, MC: null, FD: null, FIN: null, MKT: null, MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-13",
    processName: "نظافت و بهداشت",
    category: "عملیات روزانه",
    assignments: { BO: null, EM: null, OM: "A", MS: null, HC: null, CO: null, MC: null, FD: null, FIN: null, MKT: null, MNT: null, CLS: "R", SEC: null },
  },
  {
    processId: "OW-14",
    processName: "بستن روزانه",
    category: "عملیات روزانه",
    assignments: { BO: null, EM: "I", OM: "A", MS: null, HC: null, CO: null, MC: null, FD: "R", FIN: "R", MKT: null, MNT: null, CLS: "R", SEC: "R" },
  },
  {
    processId: "OW-15",
    processName: "شکایت عملیاتی",
    category: "عملیات روزانه",
    assignments: { BO: null, EM: "I", OM: "A", MS: null, HC: null, CO: null, MC: null, FD: "R", FIN: null, MKT: null, MNT: "C", CLS: null, SEC: null },
  },
  {
    processId: "OW-16",
    processName: "مدیریت حوادث و بحران",
    category: "عملیات روزانه",
    assignments: { BO: "I", EM: "C", OM: "A", MS: null, HC: null, CO: null, MC: null, FD: "I", FIN: null, MKT: null, MNT: "R", CLS: null, SEC: "R" },
  },

  // === پشتیبانی و کنترل ===
  {
    processId: "OW-17",
    processName: "نگهداری پیشگیرانه",
    category: "پشتیبانی و کنترل",
    assignments: { BO: null, EM: null, OM: "A", MS: null, HC: null, CO: null, MC: null, FD: null, FIN: "I", MKT: null, MNT: "R", CLS: null, SEC: null },
  },
  {
    processId: "OW-18",
    processName: "تعمیرات اضطراری",
    category: "پشتیبانی و کنترل",
    assignments: { BO: null, EM: "I", OM: "A", MS: null, HC: null, CO: null, MC: null, FD: null, FIN: "C", MKT: null, MNT: "R", CLS: null, SEC: null },
  },
  {
    processId: "OW-19",
    processName: "ثبت مالی روزانه",
    category: "پشتیبانی و کنترل",
    assignments: { BO: null, EM: "I", OM: null, MS: null, HC: null, CO: null, MC: null, FD: "R", FIN: "A", MKT: null, MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-20",
    processName: "گزارش‌دهی مالی",
    category: "پشتیبانی و کنترل",
    assignments: { BO: "I", EM: "C", OM: null, MS: null, HC: null, CO: null, MC: null, FD: null, FIN: "A", MKT: null, MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-21",
    processName: "بودجه‌بندی",
    category: "پشتیبانی و کنترل",
    assignments: { BO: "A", EM: "R", OM: "C", MS: "C", HC: null, CO: null, MC: null, FD: null, FIN: "R", MKT: "C", MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-22",
    processName: "استخدام و آموزش",
    category: "پشتیبانی و کنترل",
    assignments: { BO: "I", EM: "A", OM: "R", MS: null, HC: "C", CO: null, MC: null, FD: null, FIN: "I", MKT: null, MNT: null, CLS: null, SEC: null },
  },
  {
    processId: "OW-23",
    processName: "ایمنی و آتش‌نشانی",
    category: "پشتیبانی و کنترل",
    assignments: { BO: null, EM: "I", OM: "A", MS: null, HC: null, CO: null, MC: null, FD: null, FIN: null, MKT: null, MNT: null, CLS: null, SEC: "R" },
  },
  {
    processId: "OW-24",
    processName: "مدیریت شبکه‌های اجتماعی",
    category: "پشتیبانی و کنترل",
    assignments: { BO: null, EM: "C", OM: null, MS: "C", HC: null, CO: null, MC: null, FD: null, FIN: null, MKT: "A", MNT: null, CLS: null, SEC: null },
  },
];
