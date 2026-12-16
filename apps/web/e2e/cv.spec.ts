import { expect, test } from "@playwright/test";

for (const [lang, label] of [
  ["en", "Download CV"],
  ["vi", "Tải CV"],
] as const) {
  test(`${lang}: the CV button is on every page and serves the ${lang} PDF`, async ({
    page,
    request,
  }) => {
    for (const path of [`/${lang}`, `/${lang}/quick`]) {
      await page.goto(path);
      const button = page.getByRole("link", { name: label });
      await expect(button).toBeVisible();
      await expect(button).toHaveAttribute("href", `/${lang}/cv.pdf`);
      await expect(button).toHaveAttribute("download");
    }

    const response = await request.get(`/${lang}/cv.pdf`);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("application/pdf");
    expect(response.headers()["content-disposition"]).toContain(
      `Nguyen-Luong-Hieu-Thuan-CV-${lang.toUpperCase()}.pdf`,
    );
    expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  });
}

test("an unsupported locale has no CV", async ({ request }) => {
  expect((await request.get("/fr/cv.pdf")).status()).toBe(404);
});

test("the CV button stays visible on a 360px phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/vi/quick");
  await expect(page.getByRole("link", { name: "Tải CV" })).toBeInViewport();
  await page.screenshot({ path: "test-results/cv-360.png" });
});
