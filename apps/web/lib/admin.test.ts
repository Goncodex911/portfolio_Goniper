import { describe, expect, it } from "vitest";
import { isAdmin, loginEmail } from "./admin";

const admin = "gon@example.com";
const user = (email: string | undefined, appRole?: string, userRole?: string) => ({
  email,
  app_metadata: appRole ? { role: appRole } : {},
  user_metadata: userRole ? { role: userRole } : {},
});

describe("isAdmin", () => {
  it("accepts the admin role with the configured email, in any case", () => {
    expect(isAdmin(user("Gon@Example.com", "admin"), admin)).toBe(true);
    expect(isAdmin(user(admin, "admin"), ` ${admin.toUpperCase()} `)).toBe(true);
  });

  it("rejects another email even with the admin role", () => {
    expect(isAdmin(user("someone@example.com", "admin"), admin)).toBe(false);
  });

  it("ignores a role in user_metadata, which users can edit", () => {
    expect(isAdmin(user(admin, undefined, "admin"), admin)).toBe(false);
  });

  it("rejects everyone when ADMIN_EMAIL is not set, and when there is no user", () => {
    expect(isAdmin(user(admin, "admin"), undefined)).toBe(false);
    expect(isAdmin(user(admin, "admin"), " ")).toBe(false);
    expect(isAdmin(null, admin)).toBe(false);
    expect(isAdmin(user(undefined, "admin"), admin)).toBe(false);
  });
});

describe("loginEmail", () => {
  it("accepts an email and rejects anything else", () => {
    expect(loginEmail.safeParse("gon@example.com").success).toBe(true);
    for (const bad of ["", "gon", "gon@", `${"a".repeat(250)}@x.io`]) {
      expect(loginEmail.safeParse(bad).success).toBe(false);
    }
  });
});
