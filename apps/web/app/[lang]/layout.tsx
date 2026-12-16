import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { cvData, siteUrl } from "@portfolio/shared";
import { isLocale, locales } from "@portfolio/shared/i18n";
import { alternatesFor } from "@/lib/seo";
import { LanguageSwitcher } from "@/components/language-switcher";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { fullName, nickname, headline } = cvData.profile;
  const name = `${fullName} (${nickname})`;
  return {
    metadataBase: new URL(siteUrl(process.env)),
    title: { default: name, template: `%s · ${name}` },
    description: headline[lang],
    alternates: alternatesFor(lang),
  };
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <div className="fixed top-4 right-4 z-50">
          <LanguageSwitcher lang={lang} />
        </div>
        {children}
      </body>
    </html>
  );
}
