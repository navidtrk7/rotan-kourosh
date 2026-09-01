"use client";

import Sidebar from "./Sidebar";
import Header from "./Header";
import CommandPalette from "./CommandPalette";
import AdminActionBar from "@/components/admin/AdminActionBar";

export default function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <Header />
        <main className="p-4 md:p-6 lg:p-8">{children}</main>
      </div>
      <CommandPalette />
      <AdminActionBar />
    </div>
  );
}
