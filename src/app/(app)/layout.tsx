import type { Metadata } from "next";
import ClientShell from "@/components/layout/ClientShell";

export const metadata: Metadata = {
  title: "داشبورد مدیریت تحول — باشگاه کوروش",
};

export default function AppGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ClientShell>{children}</ClientShell>;
}
