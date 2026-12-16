# STORY-E01-S13-1: Vitest cho apps/web + Playwright E2E mở Quick View

> Story gốc: [E01-S13 · CI GitHub Actions + nền tảng test](../docs/stories/E01/E01-S13-ci-test.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** lập trình viên (Gon)
- **Tôi muốn:** `pnpm test` chạy unit test cho cả `packages/shared` lẫn `apps/web`, và có 1 test E2E mở Quick View trên trình duyệt thật
- **Để:** thay các bước kiểm tra tay (curl HTML) bằng test tự động, CI chạy lại được

## 2. Tiền điều kiện
- E01-S01 ✅ (Turborepo, `pnpm test` = `turbo run test`); `packages/shared` đã có Vitest (32 test)
- `apps/web` chưa có test nào; logic thuần của web hiện có: `apps/web/lib/seo.ts` (`alternatesFor`)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given `apps/web` · When chạy `pnpm test` ở root · Then Turborepo chạy Vitest của **cả** `@portfolio/shared` và `web`; alias `@/` hoạt động trong test web; có ít nhất 1 test web (`alternatesFor`: canonical, `en`/`vi`, `x-default` → `/en…`)
- **AC2:** Given `pnpm --filter web test:e2e` (Playwright, Chromium, server production `next start` qua `webServer`) · When chạy · Then test E2E: vào `/` → được chuyển sang `/en`; bấm "Quick view" → `/en/quick` có `h1` tên chủ portfolio và đủ các `h2` mục; bấm nút đổi ngôn ngữ → `/vi/quick` có `<html lang="vi">`; mở dialog dự án bằng bàn phím, Esc đóng
- **AC3:** Given E2E là tác vụ riêng · When chạy `pnpm test` · Then **không** chạy Playwright (cần trình duyệt, chậm) — chỉ `test:e2e` mới chạy; thư mục kết quả Playwright (`test-results/`, `playwright-report/`) được `.gitignore`
- **AC4:** Given `pnpm lint && pnpm typecheck` · When chạy · Then file test/config mới không lỗi lint/type

## 4. Phạm vi kỹ thuật
- **Sửa:** `apps/web/package.json` — devDeps `vitest`, `@playwright/test` (cùng phiên bản Vitest với shared nếu được); scripts `test` (`vitest run`), `test:e2e` (`playwright test`)
- **Tạo:** `apps/web/vitest.config.ts` (alias `@/`, chỉ quét `**/*.test.ts`, loại `e2e/`), `apps/web/lib/seo.test.ts`, `apps/web/playwright.config.ts` (Chromium, `webServer: pnpm start` sau build, `baseURL`), `apps/web/e2e/quick-view.spec.ts`
- **Sửa:** `.gitignore` (kết quả Playwright); `turbo.json` nếu cần task `test:e2e` (`dependsOn: ["build"]`, `cache: false`)
- **Cài đặt máy local:** `pnpm --filter web exec playwright install chromium` (tải ~150 MB trình duyệt, chỉ cho máy dev/CI)
- **Ngoài phạm vi:** workflow CI (task 2), test component React (Testing Library), nhiều trình duyệt, visual regression

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Unit test `alternatesFor`; E2E `quick-view.spec.ts` pass trên máy local
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass; `pnpm --filter web test:e2e` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
