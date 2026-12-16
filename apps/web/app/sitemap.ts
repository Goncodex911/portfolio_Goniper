import type { MetadataRoute } from "next";
import { siteUrl } from "@portfolio/shared";
import { locales } from "@portfolio/shared/i18n";

const paths = ["", "/quick"];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl(process.env);
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${origin}/${lang}${path}`,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${origin}/${l}${path}`])),
      },
    })),
  );
}
