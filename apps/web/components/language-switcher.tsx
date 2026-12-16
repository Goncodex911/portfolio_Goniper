"use client";

import { usePathname } from "next/navigation";
import { getDictionary, swapLocale, type Locale } from "@portfolio/shared/i18n";
import { buttonVariants } from "@/components/ui/button";

const ONE_YEAR = 60 * 60 * 24 * 365;

export function LanguageSwitcher({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  // shortcut: a toggle fits two locales, switch to a menu if a third is added.
  const target: Locale = lang === "en" ? "vi" : "en";
  return (
    // Plain <a>: a new [lang] remounts the root <html>, and only a full load re-runs the theme script.
    <a
      href={swapLocale(pathname, target)}
      hrefLang={target}
      // The proxy reads this cookie on the next visit to "/".
      onClick={() => {
        document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
      }}
      className={buttonVariants({ variant: "outline", size: "sm" })}
    >
      <span className="sr-only">{getDictionary(lang).language.switchTo}: </span>
      <span lang={target}>{getDictionary(target).language.name}</span>
    </a>
  );
}
