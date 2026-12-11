import { describe, expect, it } from "vitest";
import { cv, project, yearMonth, type Cv } from ".";
import { cvData } from "../seed";

const clone = (): Cv => JSON.parse(JSON.stringify(cvData)) as Cv;

describe("seed data", () => {
  it("passes the CV schema", () => {
    expect(cv.safeParse(cvData).success).toBe(true);
  });

  it("covers all three zones and never publishes a phone number", () => {
    expect(new Set(cvData.projects.map((p) => p.zone))).toEqual(
      new Set(["fullstack", "mobile", "ai"]),
    );
    // Any Vietnamese mobile number shape: 0xxxxxxxxx or +84xxxxxxxxx.
    expect(JSON.stringify(cvData)).not.toMatch(/(?:\+84|\b0)\d{9}\b/);
  });
});

describe("schema rules", () => {
  it("accepts YYYY-MM and rejects other date shapes", () => {
    expect(yearMonth.safeParse("2025-09").success).toBe(true);
    for (const bad of ["2025-9", "2025-13", "09/2025", "2025-09-01"]) {
      expect(yearMonth.safeParse(bad).success).toBe(false);
    }
  });

  it("requires both locales for localized text", () => {
    const p = { ...clone().projects[0]!, summary: { en: "Only English" } };
    expect(project.safeParse(p).success).toBe(false);
  });

  it("rejects an unknown zone", () => {
    const p = { ...clone().projects[0]!, zone: "game" };
    expect(project.safeParse(p).success).toBe(false);
  });

  it("rejects a skill pointing at a missing project", () => {
    const data = clone();
    data.skills[0]!.projects = ["does-not-exist"];
    const result = cv.safeParse(data);
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toContain("does-not-exist");
  });

  it("rejects duplicate ids", () => {
    const data = clone();
    data.projects.push(data.projects[0]!);
    expect(cv.safeParse(data).success).toBe(false);
  });

  it("rejects an end date before the start date", () => {
    const data = clone();
    data.projects[0]!.end = "2000-01";
    expect(cv.safeParse(data).success).toBe(false);
  });
});
