import type { Locale } from "../i18n";
import type { Profile } from "../schema";

/**
 * Site origin without a trailing slash: explicit setting → Vercel production domain → local dev.
 * A bare host ("gon.dev", as Vercel provides) gets https://, so `new URL()` never throws at build.
 */
export const siteUrl = (env: Record<string, string | undefined>): string => {
  const url =
    env.NEXT_PUBLIC_SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || "http://localhost:3000";
  return (/^https?:\/\//.test(url) ? url : `https://${url}`).replace(/\/+$/, "");
};

/** schema.org Person built only from public profile fields (no phone, no birth date). */
export const personJsonLd = (profile: Profile, locale: Locale, origin: string) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.nickname,
  jobTitle: profile.roles,
  description: profile.headline[locale],
  url: `${origin}/${locale}`,
  image: `${origin}${profile.avatar}`,
  email: `mailto:${profile.email}`,
  sameAs: [profile.links.github, profile.links.linkedin],
  address: { "@type": "PostalAddress", addressLocality: profile.location[locale] },
});

/** JSON for an inline <script>: "<" is escaped so content can never close the tag. */
export const jsonLdScript = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, "\\u003c");
