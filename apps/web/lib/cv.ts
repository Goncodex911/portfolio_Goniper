import { cacheLife, cacheTag } from "next/cache";
import { cv, cvData, type Cv } from "@portfolio/shared";
import { contentTables, fromRows, type DbRows } from "@portfolio/shared/db";

/** DB rows → validated CV; any failure (no env, network, bad data) falls back to the seed. */
export async function loadCv(fetchRows: () => Promise<DbRows>): Promise<Cv> {
  try {
    return cv.parse(fromRows(await fetchRows()));
  } catch (error) {
    console.warn("CV: using seed data, the database read failed:", String(error));
    return cvData;
  }
}

// Plain PostgREST reads with the public key; RLS lets anon read the content tables.
async function fetchRows(): Promise<DbRows> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("NEXT_PUBLIC_SUPABASE_URL or _PUBLISHABLE_KEY is not set");
  const tables = await Promise.all(
    contentTables.map(async (table) => {
      const res = await fetch(`${url}/rest/v1/${table}?select=*`, {
        headers: { apikey: key },
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) throw new Error(`${table}: HTTP ${res.status}`);
      return [table, await res.json()] as const;
    }),
  );
  return Object.fromEntries(tables) as DbRows;
}

/** The CV every page renders. Cached into the static pages; `revalidateTag("cv")` refreshes it. */
export async function getCv(): Promise<Cv> {
  "use cache";
  cacheTag("cv");
  // Hourly as a safety net, so a build that fell back to the seed heals by itself.
  cacheLife("hours");
  return loadCv(fetchRows);
}
