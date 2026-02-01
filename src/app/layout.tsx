import type { Metadata } from "next";
import { Cairo } from "next/font/google"; // استيراد خط كايرو
import "./globals.css";

// إعداد الخط
const cairo = Cairo({ 
  subsets: ["arabic"],
  weight: ["400", "600", "700", "800"], // الأوزان التي نحتاجها
  variable: "--font-cairo"
});

export const metadata: Metadata = {
  title: "شركة الأفق | حلول المستقبل",
  description: "الموقع الرسمي لشركة الأفق للحلول المتكاملة",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /* إضافة dir="rtl" والخط */
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>{children}</body>
    </html>
  );
}