import { describe, expect, it } from "vitest";
import { cv } from "../schema";
import { cvData } from "../seed";
import { contentTables, type DbRows, fromRows, kebab, seedSql, toRows } from ".";

describe("kebab", () => {
  it("makes database ids from names", () => {
    expect(kebab("Next.js (App Router)")).toBe("next-js-app-router");
    expect(kebab("HTML5 / CSS3")).toBe("html5-css3");
    expect(kebab("Tiếng Đức")).toBe("tieng-duc");
  });
});

describe("toRows", () => {
  const rows = toRows(cvData);

  it("renames camelCase fields and numbers list positions", () => {
    expect(rows.profile[0]).toMatchObject({ id: "main", full_name: cvData.profile.fullName });
    expect(rows.profile[0]).not.toHaveProperty("fullName");
    expect(rows.projects.map((p) => p.position)).toEqual(cvData.projects.map((_, i) => i));
    expect(rows.projects.some((p) => "teamSize" in p)).toBe(false);
  });

  it("gives skills and languages unique ids", () => {
    for (const table of ["skills", "languages"] as const) {
      const ids = rows[table].map((r) => r.id);
      expect(new Set(ids).size).toBe(cvData[table].length);
    }
  });

  it("refuses two skills that map to the same id", () => {
    const [first] = cvData.skills;
    if (!first) throw new Error("seed has no skills");
    const clash = { ...cvData, skills: [first, { ...first, name: `${first.name}!` }] };
    expect(() => toRows(clash)).toThrow(/Duplicate/);
  });

  it("round-trips through fromRows, including nulls from Postgres", () => {
    const fromDb: DbRows = { ...rows };
    for (const t of contentTables) fromDb[t] = rows[t].map((r) => ({ url: null, ...r })).reverse();
    expect(cv.parse(fromRows(fromDb))).toEqual(cvData);
  });
});

describe("seedSql", () => {
  const sql = seedSql(cvData);

  it("upserts every content table in a single statement", () => {
    expect(sql.trimEnd().endsWith(";")).toBe(true);
    expect(sql).not.toMatch(/^(begin|commit);/m);
    for (const table of contentTables) {
      expect(sql).toContain(`insert into public.${table}\n`);
    }
    expect(sql.match(/on conflict \(id\) do update/g)).toHaveLength(contentTables.length);
  });

  it("deletes rows the seed no longer has", () => {
    for (const table of contentTables) {
      expect(sql).toContain(`delete from public.${table} where id not in`);
    }
  });

  it("refuses data that would close the dollar quote", () => {
    const evil = { ...cvData, profile: { ...cvData.profile, nickname: "$seed$" } };
    expect(() => seedSql(evil)).toThrow(/\$seed\$/);
  });
});
