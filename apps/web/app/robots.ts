import type { MetadataRoute } from "next";
import { siteUrl } from "@portfolio/shared";

export default function robots(): MetadataRoute.Robots {
  return {
    // /admin and /api arrive with the CMS (E02) and the AI chat (E05).
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
    sitemap: `${siteUrl(process.env)}/sitemap.xml`,
  };
}
