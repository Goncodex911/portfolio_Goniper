import { describe, expect, it } from "vitest";
import { byNewest, byNewestDate, filterByZone, formatMonth, formatPeriod, groupSkills } from ".";
import { skillCategory } from "../schema";

describe("byNewest", () => {
  it("puts ongoing first, then latest end, then latest start", () => {
    const items = [
      { id: "old", start: "2023-01", end: "2024-01" },
      { id: "late-start", start: "2025-12", end: "2026-05" },
      { id: "early-start", start: "2025-06", end: "2026-05" },
      { id: "ongoing", start: "2020-01", end: null },
      { id: "latest-end", start: "2025-11", end: "2026-06" },
    ];
    expect([...items].sort(byNewest).map((i) => i.id)).toEqual([
      "ongoing",
      "latest-end",
      "late-start",
      "early-start",
      "old",
    ]);
  });
});

describe("formatPeriod", () => {
  it("formats per locale", () => {
    expect(formatPeriod({ start: "2025-11", end: "2026-06" }, "en")).toBe("Nov 2025 – Jun 2026");
    expect(formatPeriod({ start: "2025-11", end: "2026-06" }, "vi")).toBe("11/2025 – 06/2026");
  });

  it("ends an ongoing period with the localized 'present'", () => {
    expect(formatPeriod({ start: "2023-11", end: null }, "en")).toBe("Nov 2023 – Present");
    expect(formatPeriod({ start: "2023-11", end: null }, "vi")).toBe("11/2023 – Hiện tại");
  });

  it("does not shift months by time zone", () => {
    expect(formatPeriod({ start: "2025-01", end: "2025-12" }, "en")).toBe("Jan 2025 – Dec 2025");
  });
});

describe("filterByZone", () => {
  const items = [
    { id: "a", zone: "ai" as const },
    { id: "f1", zone: "fullstack" as const },
    { id: "f2", zone: "fullstack" as const },
  ];

  it("returns everything for 'all', in the original order", () => {
    expect(filterByZone(items, "all").map((i) => i.id)).toEqual(["a", "f1", "f2"]);
  });

  it("keeps only the chosen zone", () => {
    expect(filterByZone(items, "fullstack").map((i) => i.id)).toEqual(["f1", "f2"]);
  });

  it("returns an empty list when no item matches", () => {
    expect(filterByZone(items, "mobile")).toEqual([]);
  });
});

describe("groupSkills", () => {
  it("puts every schema category into one of the four groups, in display order", () => {
    const skills = skillCategory.options.map((category) => ({ name: category, category }));
    expect(groupSkills(skills).map((g) => [g.group, g.skills.map((s) => s.name)])).toEqual([
      ["fullstack", ["language", "frontend", "backend", "database", "integration"]],
      ["mobile", ["mobile"]],
      ["ai", ["ai"]],
      ["tools", ["devops", "tools", "soft"]],
    ]);
  });

  it("keeps the original order inside a group and drops empty groups", () => {
    const skills = [
      { name: "Docker", category: "devops" as const },
      { name: "React", category: "frontend" as const },
      { name: "Git", category: "tools" as const },
    ];
    expect(groupSkills(skills)).toEqual([
      { group: "fullstack", skills: [skills[1]] },
      { group: "tools", skills: [skills[0], skills[2]] },
    ]);
  });
});

describe("byNewestDate", () => {
  it("sorts newest first, keeps ties in order and puts undated items last", () => {
    const items = [
      { id: "undated-1" },
      { id: "old", date: "2024-05" },
      { id: "new-a", date: "2026-10" },
      { id: "undated-2" },
      { id: "new-b", date: "2026-10" },
    ];
    expect([...items].sort(byNewestDate).map((i) => i.id)).toEqual([
      "new-a",
      "new-b",
      "old",
      "undated-1",
      "undated-2",
    ]);
  });
});

describe("formatMonth", () => {
  it("formats a single month per locale", () => {
    expect(formatMonth("2026-10", "en")).toBe("Oct 2026");
    expect(formatMonth("2026-10", "vi")).toBe("10/2026");
  });
});
