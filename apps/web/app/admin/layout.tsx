import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Quản trị",
  robots: { index: false, follow: false },
};

// /admin sits outside /[lang], so it is its own root layout; the owner reads it in Vietnamese.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="vi" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
