import { describe, expect, it } from "vitest";
import { byNewest, formatPeriod } from ".";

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
