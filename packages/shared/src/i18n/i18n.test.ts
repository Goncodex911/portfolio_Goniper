import { describe, expect, it } from "vitest";
import { defaultLocale, getDictionary, isLocale, pickLocale, swapLocale } from ".";

/** "a.b.c" → string value, for every leaf of a nested dictionary. */
const leaves = (obj: object, prefix = ""): Record<string, unknown> =>
  Object.entries(obj).reduce<Record<string, unknown>>((acc, [key, value]) => {
    const path = prefix + key;
    return typeof value === "object" && value !== null
      ? { ...acc, ...leaves(value, `${path}.`) }
      : { ...acc, [path]: value };
  }, {});

describe("i18n", () => {
  it("defaults to English", () => {
    expect(defaultLocale).toBe("en");
  });

  it("accepts only supported locales", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("vi")).toBe(true);
    for (const bad of ["fr", "EN", "", "en-US"]) expect(isLocale(bad)).toBe(false);
  });

  it("picks the first-visit locale: cookie, then Accept-Language, then default", () => {
    expect(pickLocale("vi", "en-US,en;q=0.9")).toBe("vi");
    expect(pickLocale("en", "vi-VN,vi;q=0.9")).toBe("en");
    expect(pickLocale("fr", "vi-VN,vi;q=0.9")).toBe("vi"); // invalid cookie is ignored
    expect(pickLocale(undefined, "vi")).toBe("vi");
    expect(pickLocale(undefined, "en-US,vi;q=0.9")).toBe("en");
    expect(pickLocale(undefined, "video/x")).toBe("en"); // "vi" must be a whole tag
    expect(pickLocale(undefined, null)).toBe("en");
  });

  it("swaps the locale prefix and keeps the rest of the path", () => {
    expect(swapLocale("/en", "vi")).toBe("/vi");
    expect(swapLocale("/en/quick", "vi")).toBe("/vi/quick");
    expect(swapLocale("/vi/quick?tab=projects#top", "en")).toBe("/en/quick?tab=projects#top");
    expect(swapLocale("/en?ref=x", "vi")).toBe("/vi?ref=x");
    expect(swapLocale("/english/x", "vi")).toBe("/vi/english/x"); // only a whole segment counts
    expect(swapLocale("/", "vi")).toBe("/vi");
  });

  it("returns the dictionary of the requested locale", () => {
    expect(getDictionary("en").actions.downloadCv).toBe("Download CV");
    expect(getDictionary("vi").actions.downloadCv).toBe("Tải CV");
  });

  it("has the same keys in every locale and no empty strings", () => {
    const en = leaves(getDictionary("en"));
    const vi = leaves(getDictionary("vi"));
    expect(Object.keys(vi).sort()).toEqual(Object.keys(en).sort());
    for (const value of [...Object.values(en), ...Object.values(vi)]) {
      expect(typeof value === "string" && value.trim().length > 0).toBe(true);
    }
  });
});
