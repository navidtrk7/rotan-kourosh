import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const vazir = localFont({
  src: [
    {
      path: "../../public/fonts/Vazirmatn-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Vazirmatn-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Vazirmatn-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Vazirmatn-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Vazirmatn-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: "باشگاه کوروش — سفر تحول از سنتی به مدرن",
  description:
    "پلتفرم مدیریت تحول باشگاه کوروش: از باشگاه سنتی به سازمان مدرن و مستند. داشبورد تحول، ۲۴ ورکفلو، ماتریس RACI و نقشه راه چهارفازی.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={`h-full antialiased ${vazir.variable}`}>
      <body className={`min-h-full font-[var(--font-vazir),sans-serif] ${vazir.className}`}>
        {children}
      </body>
    </html>
  );
}

