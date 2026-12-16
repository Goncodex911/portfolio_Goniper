# STORY-E01-S13-2: Workflow GitHub Actions `ci.yml` + cache

> Story gốc: [E01-S13 · CI GitHub Actions + nền tảng test](../docs/stories/E01/E01-S13-ci-test.md) · Trạng thái: in-progress (chờ CI xanh trên GitHub)

## 1. Mô tả (User Story)
- **Là:** lập trình viên (Gon)
- **Tôi muốn:** mỗi lần push và mỗi Pull Request đều tự chạy lint → typecheck → test → build → E2E
- **Để:** không đưa lỗi lên `develop`/`main` (production Vercel deploy từ `main`)

## 2. Tiền điều kiện
- STORY-E01-S13-1 ✅ (`pnpm test` chạy cả web; `pnpm --filter web test:e2e` chạy local)
- `.github/workflows/` hiện chỉ có `.gitkeep`; `main` có ruleset bắt buộc PR (thêm required check là việc của người dùng trên GitHub, không làm bằng code)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given push lên bất kỳ nhánh nào hoặc PR vào `develop`/`main` · When workflow `ci.yml` chạy · Then các bước theo thứ tự: checkout → pnpm (phiên bản từ `packageManager`) → Node 22 → `pnpm install --frozen-lockfile` → `format:check` → `lint` → `typecheck` → `test` → `build` → cài Chromium → `test:e2e`
- **AC2:** Given chạy lần 2 không đổi gì · When xem log · Then **cache pnpm store** (qua `actions/setup-node` `cache: pnpm`) và **cache Turborepo** (`.turbo` qua `actions/cache`, key theo commit, restore theo nhánh) đều trúng; cache trình duyệt Playwright theo phiên bản
- **AC3:** Given workflow · When xem file · Then không dùng secret nào (CI không cần khóa API ở giai đoạn này), quyền `contents: read`, có `concurrency` hủy lần chạy cũ cùng nhánh, `timeout-minutes` hợp lý; khi E2E lỗi thì upload `playwright-report` làm artifact
- **AC4:** Given push nhánh `feat/ci` · When workflow chạy trên GitHub · Then **xanh** — máy chưa có `gh` CLI nên người dùng xác nhận ở tab **Actions** trên GitHub (hoặc cài `gh` để Claude tự xem); báo người dùng cách bật required status check cho `main` (không tự đổi cài đặt repo)

## 4. Phạm vi kỹ thuật
- **Tạo:** `.github/workflows/ci.yml`; xóa `.github/workflows/.gitkeep`
- **Sửa:** `CLAUDE.md`/`PROMPT_HD.md` (1 dòng: CI chạy gì, xem bằng `gh run list`) nếu cần
- **Ngoài phạm vi:** deploy Vercel (S14), Lighthouse CI (S14), Turborepo Remote Cache (cần tài khoản), Dependabot, thay đổi ruleset GitHub

## 5. Kiểm thử & Định nghĩa hoàn thành
- [ ] Workflow chạy xanh trên GitHub cho nhánh `feat/ci` (người dùng xác nhận ở tab Actions); lần chạy lại trúng cache
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass local
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [ ] Cập nhật trạng thái trong `tasks/INDEX.md`; story E01-S13 ✅ trong epic
