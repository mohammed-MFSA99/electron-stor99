import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "إلكترون (Elektron) — المتجر الهجين الذكي",
  description:
    "اختر مشروعًا جاهزًا أو صِف فكرتك لمساعد إلكترون، وراجع المكونات الإلكترونية وتكلفتها بالدولار قبل تجهيز طلبك عبر واتساب.",
  icons: { icon: { url: "/identity/icon.svg", type: "image/svg+xml" } },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
