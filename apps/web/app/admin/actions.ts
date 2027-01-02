"use server";

import { redirect } from "next/navigation";
import { siteUrl } from "@portfolio/shared";
import { loginEmail } from "@/lib/admin";
import { createClient } from "@/lib/supabase/server";

export type LoginState = { status: "idle" | "sent" | "invalid" };

// shortcut: no CAPTCHA or rate limit, so repeated submits can use up Supabase's hourly email quota;
// add Supabase Auth CAPTCHA (Turnstile) or the E02-S07 rate limiter when that ships.
export async function sendMagicLink(_: LoginState, form: FormData): Promise<LoginState> {
  const email = loginEmail.safeParse(String(form.get("email") ?? "").trim());
  if (!email.success) return { status: "invalid" };
  const supabase = await createClient();
  if (!supabase) return { status: "sent" };
  // shouldCreateUser: false, so only the account made in the dashboard can get a link.
  const { error } = await supabase.auth.signInWithOtp({
    email: email.data,
    options: { shouldCreateUser: false, emailRedirectTo: `${siteUrl(process.env)}/auth/callback` },
  });
  if (error) console.warn("admin login: magic link not sent:", error.message);
  // Same answer either way, so the form does not reveal which emails have an account.
  return { status: "sent" };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase?.auth.signOut();
  redirect("/admin/login");
}
