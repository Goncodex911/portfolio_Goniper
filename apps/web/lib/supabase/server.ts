import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { Database } from "@portfolio/shared/db";

/**
 * Supabase client for Server Components, Server Actions and Route Handlers; the session lives in cookies.
 * Null when the Supabase env is missing (e.g. CI), so callers decide how to degrade.
 */
export async function createClient() {
  // Cookies first: it marks the caller as request-time, so the build never prerenders it.
  const store = await cookies();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    console.warn("supabase: NEXT_PUBLIC_SUPABASE_URL or _PUBLISHABLE_KEY is not set");
    return null;
  }
  return createServerClient<Database>(url, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          for (const { name, value, options } of list) store.set(name, value, options);
        } catch {
          // Server Components cannot set cookies; the proxy refreshes the session instead (S04-2).
        }
      },
    },
  });
}
