import { expect, test } from "@playwright/test";

const dark = /\bdark\b/;

test.describe("with a dark system theme", () => {
  test.use({ colorScheme: "dark" });

  test("the head script sets dark before any bundle runs (no flash)", async ({ page }) => {
    // Block every JS bundle: React never hydrates, so only the inline script can set the class.
    await page.route("**/_next/static/**/*.js", (route) => route.abort());
    await page.goto("/en");
    await expect(page.locator("html")).toHaveClass(dark);
  });

  test("dark stays on through navigation and a language switch", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("link", { name: /Quick view/ }).click();
    await expect(page).toHaveURL(/\/en\/quick$/);
    await expect(page.locator("html")).toHaveClass(dark);
    await page.getByRole("link", { name: /Switch to Vietnamese/ }).click();
    await expect(page).toHaveURL(/\/vi\/quick$/);
    await expect(page.locator("html")).toHaveClass(dark);
  });

  test("a manual choice beats the system and persists", async ({ page }) => {
    await page.goto("/en");
    const html = page.locator("html");
    const toggle = page.getByRole("button", { name: "Dark mode" });
    await expect(toggle).toHaveAttribute("aria-pressed", "true");

    await toggle.click();
    await expect(html).not.toHaveClass(dark);
    await expect(toggle).toHaveAttribute("aria-pressed", "false");

    await page.reload();
    await expect(html).not.toHaveClass(dark);
    await page.getByRole("link", { name: /Switch to Vietnamese/ }).click();
    await expect(page).toHaveURL(/\/vi$/);
    await expect(html).not.toHaveClass(dark);
    await expect(page.getByRole("button", { name: "Chế độ tối" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });
});

test("a light system theme starts light", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en");
  await expect(page.locator("html")).not.toHaveClass(dark);
});
