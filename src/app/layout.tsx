import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "باشگاه کوروش — سفر تحول از سنتی به مدرن",
  description:
    "پلتفرم مدیریت تحول باشگاه کوروش: از باشگاه سنتی به سازمان مدرن و مستند. داشبورد تحول، ۲۴ ورکفلو، ماتریس RACI و نقشه راه چهارفازی.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased">
      <body className="min-h-full font-[Vazirmatn]">{children}</body>
    </html>
  );
}
