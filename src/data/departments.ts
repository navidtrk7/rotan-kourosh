import type { DepartmentInfo } from "@/types";

export const departments: DepartmentInfo[] = [
  {
    id: "sales",
    title: "فروش و عضویت",
    color: "hsl(142, 60%, 45%)",
    icon: "ShoppingCart",
    maturityScore: 45,
  },
  {
    id: "operations",
    title: "عملیات",
    color: "hsl(210, 60%, 50%)",
    icon: "Settings",
    maturityScore: 55,
  },
  {
    id: "training",
    title: "فنی و مربیان",
    color: "hsl(280, 55%, 50%)",
    icon: "Dumbbell",
    maturityScore: 40,
  },
  {
    id: "finance",
    title: "مالی",
    color: "hsl(35, 70%, 50%)",
    icon: "Wallet",
    maturityScore: 60,
  },
  {
    id: "marketing",
    title: "مارکتینگ",
    color: "hsl(340, 60%, 50%)",
    icon: "Megaphone",
    maturityScore: 35,
  },
];
