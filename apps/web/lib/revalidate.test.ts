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

  it("ignores whitespace and newlines around either secret", () => {
    expect(isAuthorized(`Bearer ${secret}`, `${secret}\r\n`)).toBe(true);
    expect(isAuthorized(`Bearer  ${secret} `, ` ${secret}`)).toBe(true);
  });

  it("does not let whitespace pad a short secret past the length check", () => {
    expect(isAuthorized("Bearer abc", `abc${" ".repeat(40)}`)).toBe(false);
  });

  it("rejects a server secret shorter than 32 characters, even when it matches", () => {
    expect(isAuthorized("Bearer abc123", "abc123")).toBe(false);
  });
});
