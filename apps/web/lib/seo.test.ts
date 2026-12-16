import { describe, expect, it } from "vitest";
import { alternatesFor } from "@/lib/seo";

describe("alternatesFor", () => {
  it("points canonical and hreflang at the same page in each locale", () => {
    expect(alternatesFor("vi", "/quick")).toEqual({
      canonical: "/vi/quick",
      languages: { en: "/en/quick", vi: "/vi/quick", "x-default": "/en/quick" },
    });
  });

  it("works for the locale root", () => {
    expect(alternatesFor("en").canonical).toBe("/en");
    expect(alternatesFor("en").languages["x-default"]).toBe("/en");
  });
});
