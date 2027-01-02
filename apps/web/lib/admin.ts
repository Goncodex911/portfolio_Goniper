import type { User } from "@supabase/supabase-js";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export const loginEmail = z.email().max(254);

/**
 * Admin = the role the RLS policies check (app_metadata, which users cannot edit)
 * AND the one configured email. user_metadata is user-editable, so it never counts.
 */
export function isAdmin(
  user: Pick<User, "email" | "app_metadata"> | null,
  adminEmail: string | undefined,
): boolean {
  if (!user?.email || !adminEmail?.trim()) return false;
  return (
    user.app_metadata.role === "admin" &&
    user.email.toLowerCase() === adminEmail.trim().toLowerCase()
  );
}

/** The signed-in admin, or null. getUser() asks Supabase to verify the token; getSession() would trust the cookie. */
export async function getAdmin(): Promise<User | null> {
  const supabase = await createClient();
  // No Supabase env (e.g. CI): nobody is admin, so /admin shows the login page instead of a 500.
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return isAdmin(data.user, process.env.ADMIN_EMAIL) ? data.user : null;
}
