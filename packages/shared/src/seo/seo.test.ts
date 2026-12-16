import { describe, expect, it } from "vitest";
import { cvData } from "../seed";
import { jsonLdScript, personJsonLd, siteUrl } from ".";

describe("siteUrl", () => {
  it("prefers the explicit setting and drops trailing slashes", () => {
    expect(
      siteUrl({
        NEXT_PUBLIC_SITE_URL: "https://gon.dev/",
        VERCEL_PROJECT_PRODUCTION_URL: "x.vercel.app",
      }),
    ).toBe("https://gon.dev");
  });

  it("falls back to the Vercel production domain with https", () => {
    expect(siteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "portfolio.vercel.app" })).toBe(
      "https://portfolio.vercel.app",
    );
  });

  it("adds https:// to a bare host in the explicit setting", () => {
    expect(siteUrl({ NEXT_PUBLIC_SITE_URL: "gon.dev" })).toBe("https://gon.dev");
  });

  it("falls back to local dev, also when values are empty", () => {
    expect(siteUrl({})).toBe("http://localhost:3000");
    expect(siteUrl({ NEXT_PUBLIC_SITE_URL: "", VERCEL_PROJECT_PRODUCTION_URL: "" })).toBe(
      "http://localhost:3000",
    );
  });
});

describe("personJsonLd", () => {
  const origin = "https://gon.dev";

  it("describes the owner per locale with absolute URLs", () => {
    const vi = personJsonLd(cvData.profile, "vi", origin);
    expect(vi).toMatchObject({
      "@type": "Person",
      name: cvData.profile.fullName,
      url: "https://gon.dev/vi",
      image: "https://gon.dev/images/avatar.webp",
      description: cvData.profile.headline.vi,
      sameAs: [cvData.profile.links.github, cvData.profile.links.linkedin],
    });
  });

  it("never contains a phone number or birth date", () => {
    const json = JSON.stringify(personJsonLd(cvData.profile, "en", origin));
    expect(json).not.toMatch(/(?:\+84|\b0)\d{9}\b/);
    expect(json).not.toMatch(/telephone|birth/i);
  });
});

describe("jsonLdScript", () => {
  it("escapes < so the data cannot close the script tag", () => {
    expect(jsonLdScript({ x: "</script><b>" })).toBe('{"x":"\\u003c/script>\\u003cb>"}');
  });
});
