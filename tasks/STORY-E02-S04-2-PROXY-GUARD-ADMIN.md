# STORY-E02-S04-2: Proxy chặn toàn bộ `/admin`, có e2e

> Story gốc: [E02-S04 · Đăng nhập trang quản trị](../docs/stories/E02/E02-S04-auth-admin.md) · Trạng thái: todo

## 1. Mô tả (User Story)
- **Là:** chủ portfolio (Gon)
- **Tôi muốn:** mọi đường dẫn dưới `/admin` tự đẩy người lạ về trang đăng nhập
- **Để:** không trang quản trị nào lỡ mở cho người ngoài, kể cả trang thêm sau này

## 2. Tiền điều kiện
- STORY-E02-S04-1 ✅ (`getAdmin()`, `/admin/login`, `/auth/callback`)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given chưa đăng nhập · When mở `/admin` hoặc `/admin/bat-ky` · Then `proxy.ts` chuyển tới `/admin/login` (kiểm nhanh bằng cookie phiên, có làm mới token theo mẫu `@supabase/ssr`); `/admin/login` không bị chặn
- **AC2:** Given đã đăng nhập nhưng không phải admin · When mở `/admin` · Then bị đẩy về `/admin/login?error=forbidden` và phiên bị đăng xuất
- **AC3:** Given proxy bị bỏ qua (vd. prefetch) · When render trang `/admin/*` · Then layout/trang vẫn gọi `getAdmin()` và `redirect` nếu không phải admin (phòng thủ hai lớp theo hướng dẫn Next 16)
- **AC4:** Proxy vẫn giữ hành vi cũ ở `/` (chọn ngôn ngữ) và không chạy trên trang công khai, asset, `/api/*`
- **AC5:** E2E Playwright: chưa đăng nhập mở `/admin` → thấy form đăng nhập; trang công khai vẫn như cũ

## 4. Phạm vi kỹ thuật
- **Sửa:** `apps/web/proxy.ts` (matcher `["/", "/admin/:path*"]`), `apps/web/app/admin/layout.tsx` (gọi `getAdmin()`, trừ trang login)
- **Tạo:** `apps/web/e2e/admin.spec.ts`; unit test cho nhánh quyết định của proxy nếu tách được thành hàm thuần
- **Ngoài phạm vi:** CRUD (S05), giới hạn số lần gửi magic link ngoài mặc định của Supabase

## 5. Kiểm thử & Định nghĩa hoàn thành
- [ ] E2E chuyển hướng `/admin` → `/admin/login` khi chưa đăng nhập
- [ ] `pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e` pass
- [ ] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [ ] Cập nhật trạng thái trong `tasks/INDEX.md`; story E02-S04 ✅ trong epic
