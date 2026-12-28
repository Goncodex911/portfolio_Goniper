import { describe, expect, it } from "vitest";
import { isAuthorized } from "./revalidate";

describe("isAuthorized", () => {
  const secret = "s".repeat(40);

  it("accepts the right bearer secret", () => {
    expect(isAuthorized(`Bearer ${secret}`, secret)).toBe(true);
  });

  it.each([
    ["no header", null],
    ["wrong secret", "Bearer nope"],
    ["secret without Bearer", secret],
    ["empty bearer", "Bearer "],
  ])("rejects %s", (_, header) => {
    expect(isAuthorized(header, secret)).toBe(false);
  });

  it("rejects everything when the server has no secret", () => {
    expect(isAuthorized("Bearer ", undefined)).toBe(false);
    expect(isAuthorized("Bearer ", "")).toBe(false);
  });

  it("rejects a server secret shorter than 32 characters, even when it matches", () => {
    expect(isAuthorized("Bearer abc123", "abc123")).toBe(false);
  });
});
