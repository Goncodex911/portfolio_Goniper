import type { Cv } from "../schema";

/** Content tables of supabase/migrations, in the order they are seeded. */
export const contentTables = [
  "profile",
  "education",
  "experience",
  "projects",
  "skills",
  "languages",
  "certificates",
  "awards",
] as const;
export type ContentTable = (typeof contentTables)[number];

type Row = Record<string, unknown>;
export type Rows = Record<ContentTable, Row[]>;

/** "Next.js (App Router)" → "next-js-app-router" */
export const kebab = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Schema fields whose column name differs (camelCase in Zod, snake_case in Postgres).
const columnOf: Record<string, string> = { fullName: "full_name", teamSize: "team_size" };
const fieldOf = Object.fromEntries(Object.entries(columnOf).map(([f, c]) => [c, f]));

const rename = (row: Row, names: Record<string, string>) =>
  Object.fromEntries(Object.entries(row).map(([k, v]) => [names[k] ?? k, v]));

// Skills and languages have no id in the schema; the database needs one.
const withIds = <T>(items: readonly T[], idOf: (item: T) => string) => {
  const ids = items.map(idOf);
  const duplicate = ids.find((id, i) => !id || ids.indexOf(id) !== i);
  if (duplicate !== undefined) throw new Error(`Duplicate or empty id "${duplicate}"`);
  return items.map((item, i) => ({ id: ids[i], ...item }));
};

const listed = (items: readonly object[]) =>
  items.map((item, position) => rename({ ...item, position }, columnOf));

/** CV → one array of rows per table; list order becomes `position`. */
export const toRows = (cv: Cv): Rows => ({
  profile: [rename({ id: "main", ...cv.profile }, columnOf)],
  education: listed(cv.education),
  experience: listed(cv.experience),
  projects: listed(cv.projects),
  skills: listed(withIds(cv.skills, (s) => kebab(s.name))),
  languages: listed(withIds(cv.languages, (l) => kebab(l.name.en))),
  certificates: listed(cv.certificates),
  awards: listed(cv.awards),
});

// Postgres returns null for empty optional columns; the schema wants the key absent.
// Only `end` keeps its null: it means "present".
const items = (rows: Row[], drop = ["position"]) =>
  [...rows]
    .sort((a, b) => Number(a.position) - Number(b.position))
    .map((row) =>
      Object.fromEntries(
        Object.entries(rename(row, fieldOf)).filter(
          ([k, v]) => !drop.includes(k) && (k === "end" || v != null),
        ),
      ),
    );

const withoutId = (rows: Row[]) => items(rows, ["position", "id"]);

/** Inverse of `toRows`. The result is unvalidated: parse it with the `cv` schema. */
export const fromRows = (rows: Rows): unknown => ({
  profile: withoutId(rows.profile)[0],
  education: items(rows.education),
  experience: items(rows.experience),
  projects: items(rows.projects),
  skills: withoutId(rows.skills),
  languages: withoutId(rows.languages),
  certificates: items(rows.certificates),
  awards: items(rows.awards),
});

const quote = (name: string) => `"${name}"`;
const tag = "$seed$";

/**
 * Idempotent upsert of the whole CV as ONE statement (`supabase db query` runs one per call,
 * and one statement is atomic). It returns the rows upserted per table. Values travel as one
 * JSON literal per table, so no value is ever spliced into SQL text.
 */
export const seedSql = (cv: Cv): string => {
  const rows = toRows(cv);
  const upserts = contentTables.map((table) => {
    const json = JSON.stringify(rows[table]);
    if (json.includes(tag)) throw new Error(`Seed data contains ${tag}`);
    // Every column of every row, so a field removed from the seed becomes null on update.
    const columns = [...new Set(rows[table].flatMap(Object.keys))]
      .filter((c) => c !== "id")
      .map(quote);
    const source = `jsonb_populate_recordset(null::public.${table}, ${tag}${json}${tag})`;
    return [
      // The seed is the source of truth: rows it no longer has (renamed, removed) go away.
      `${table}_gone as (`,
      `  delete from public.${table} where id not in (select id from ${source})),`,
      `${table} as (`,
      `  insert into public.${table}`,
      `  select * from ${source}`,
      `  on conflict (id) do update set (${columns.join(", ")})`,
      `    = row(${columns.map((c) => `excluded.${c}`).join(", ")})`,
      `  returning 1)`,
    ].join("\n");
  });
  const counts = contentTables.map((t) => `(select count(*) from ${t}) as ${t}`);
  return `with\n${upserts.join(",\n")}\nselect ${counts.join(", ")};\n`;
};
