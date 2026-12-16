import { locales } from "@portfolio/shared/i18n";

/** canonical + hreflang for a path under /[lang] (e.g. "" or "/quick"); English is the x-default. */
export const alternatesFor = (lang: string, path = "") => ({
  canonical: `/${lang}${path}`,
  languages: {
    ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
    "x-default": `/en${path}`,
  },
});
