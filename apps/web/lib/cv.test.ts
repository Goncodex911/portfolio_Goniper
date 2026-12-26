import { afterEach, describe, expect, it, vi } from "vitest";
import { cvData } from "@portfolio/shared";
import { toRows } from "@portfolio/shared/db";
import { loadCv } from "./cv";

describe("loadCv", () => {
  afterEach(() => vi.restoreAllMocks());
  const quiet = () => vi.spyOn(console, "warn").mockImplementation(() => {});

  it("uses the database when its rows are valid", async () => {
    const rows = toRows(cvData);
    const [first] = rows.skills;
    if (!first) throw new Error("seed has no skills");
    rows.skills = [{ ...first, name: "From DB" }];
    const result = await loadCv(async () => rows);
    expect(result.skills.map((s) => s.name)).toEqual(["From DB"]);
  });

  it("falls back to the seed when the read fails", async () => {
    const warn = quiet();
    const result = await loadCv(async () => {
      throw new Error("timeout");
    });
    expect(result).toBe(cvData);
    expect(warn).toHaveBeenCalledOnce();
  });

  it("falls back to the seed when the rows do not match the schema", async () => {
    quiet();
    const rows = toRows(cvData);
    rows.profile = [];
    expect(await loadCv(async () => rows)).toBe(cvData);
  });
});
