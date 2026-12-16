import { expect, test } from "@playwright/test";

const sections = [
  "About me",
  "Experience",
  "Education",
  "Projects",
  "Skills",
  "Languages",
  "Certificates",
  "Awards",
];

test("a recruiter reaches the quick view, opens a project and switches language", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);

  await page.getByRole("link", { name: /Quick view/ }).click();
  await expect(page).toHaveURL(/\/en\/quick$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Nguyễn Lương Hiếu Thuận");
  for (const name of sections) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }

  // Project details open and close with the keyboard, and focus returns to the trigger.
  const trigger = page.getByRole("button", { name: "View details: PickMe3D" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "PickMe3D" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  // The language switch keeps the path, and the choice is remembered on the next visit to "/".
  await page.getByRole("link", { name: /Switch to Vietnamese/ }).click();
  await expect(page).toHaveURL(/\/vi\/quick$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "vi");
  await page.goto("/");
  await expect(page).toHaveURL(/\/vi$/);
});

test("an unsupported locale is a 404", async ({ page }) => {
  const response = await page.goto("/fr");
  expect(response?.status()).toBe(404);
});
