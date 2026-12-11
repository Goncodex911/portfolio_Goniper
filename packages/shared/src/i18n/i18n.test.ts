import { describe, expect, it } from "vitest";
import { defaultLocale, getDictionary, isLocale } from ".";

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
