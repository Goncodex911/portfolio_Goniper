import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { siteUrl } from "@portfolio/shared";
import { getDictionary, isLocale, locales } from "@portfolio/shared/i18n";
import { buttonVariants } from "@/components/ui/button";
import { alternatesFor } from "@/lib/seo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { themeScript } from "@/lib/theme";
import { getCv } from "@/lib/cv";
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
  const { fullName, nickname, headline } = (await getCv()).profile;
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
    // The theme script adds "dark" to <html> before hydration.
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <div className="fixed top-4 right-4 z-50 flex gap-2">
          <a
            href={`/${lang}/cv.pdf`}
            download
            className={buttonVariants({ variant: "default", size: "sm" })}
          >
            <Download aria-hidden />
            {getDictionary(lang).actions.downloadCv}
          </a>
          <ThemeToggle lang={lang} />
          <LanguageSwitcher lang={lang} />
        </div>
        {children}
      </body>
    </html>
  );
}
