import { describe, expect, it } from "vitest";
import { cvData } from "@portfolio/shared";
import { cvFileName, renderCv } from "./cv-pdf";

describe("cvFileName", () => {
  it("strips Vietnamese marks, including đ, and joins with dashes", () => {
    expect(cvFileName("Nguyễn Lương Hiếu Thuận", "en")).toBe("Nguyen-Luong-Hieu-Thuan-CV-EN.pdf");
    expect(cvFileName(" Đặng  Văn A ", "vi")).toBe("Dang-Van-A-CV-VI.pdf");
  });
});

describe("renderCv", () => {
  it.each(["en", "vi"] as const)("renders a PDF for %s", async (lang) => {
    const pdf = await renderCv(lang, cvData);
    expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  });
});
