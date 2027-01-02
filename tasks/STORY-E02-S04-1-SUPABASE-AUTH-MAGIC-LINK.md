# STORY-E02-S04-1: Đăng nhập `/admin` bằng magic link Supabase, kiểm quyền admin

> Story gốc: [E02-S04 · Đăng nhập trang quản trị](../docs/stories/E02/E02-S04-auth-admin.md) · Trạng thái: in-progress

## 1. Mô tả (User Story)
- **Là:** chủ portfolio (Gon)
- **Tôi muốn:** nhập email ở `/admin/login`, bấm link trong thư là vào được `/admin`
- **Để:** chỉ tôi có phiên đăng nhập admin, không cần nhớ mật khẩu

## 2. Tiền điều kiện
- E02-S01 ✅ (RLS dùng `app_metadata.role = 'admin'`, ADR #9)
- Người dùng làm trên Supabase Dashboard (Claude hướng dẫn, không đọc mật khẩu/khóa):
  - **Authentication → Sign In / Providers:** tắt "Allow new users to sign up" (không ai tự tạo tài khoản)
  - **Authentication → Users → Add user:** tạo user bằng email của mình; đặt `app_metadata.role = "admin"` (Claude đưa câu SQL, chạy bằng `supabase db query --remote` khi người dùng đồng ý)
  - **Authentication → URL Configuration:** Site URL = production; Redirect URLs thêm `https://portfolio-goniper.vercel.app/auth/callback` và `http://localhost:3000/auth/callback`
- Vercel (Production + Preview): `ADMIN_EMAIL` (không phải `NEXT_PUBLIC_`)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given `/admin/login` · When nhập email hợp lệ và gửi · Then Server Action (Zod validate email) gọi `signInWithOtp({ shouldCreateUser: false, emailRedirectTo: <site>/auth/callback })`; luôn hiện cùng một thông báo "Nếu email hợp lệ, link đã được gửi" (không tiết lộ email nào tồn tại)
- **AC2:** Given link trong email · When mở · Then `/auth/callback` đổi `code` lấy phiên (cookie httpOnly qua `@supabase/ssr`) rồi chuyển tới `/admin`; `code` lỗi/hết hạn → về `/admin/login?error=1`
- **AC3:** Given một phiên · When kiểm quyền · Then `isAdmin(user)` chỉ đúng khi `app_metadata.role === "admin"` **và** email trùng `ADMIN_EMAIL` (so không phân biệt hoa thường); `user_metadata.role` không có tác dụng. Có unit test
- **AC4:** Given `/admin` · When đã đăng nhập admin · Then thấy trang tổng quan tối thiểu (email đang đăng nhập + nút Đăng xuất); nút Đăng xuất xóa phiên và về `/admin/login`
- **AC5:** Không lộ khóa: chỉ dùng publishable key; không thêm service-role key vào web

## 4. Phạm vi kỹ thuật
- **Tạo:** `apps/web/lib/supabase/server.ts` (`createServerClient` đọc/ghi cookie qua `next/headers`), `apps/web/lib/admin.ts` (`isAdmin`, `getAdmin()` — DAL dùng `supabase.auth.getUser()`, không tin `getSession()`), `apps/web/lib/admin.test.ts`, `apps/web/app/admin/layout.tsx` (root layout riêng: `<html>`/`<body>`, `robots: noindex`), `app/admin/login/page.tsx` + `actions.ts`, `app/admin/page.tsx`, `app/auth/callback/route.ts`
- **Sửa:** `apps/web/package.json` thêm `@supabase/ssr` + `@supabase/supabase-js`; `turbo.json` nếu cần; `CLAUDE.md`
- **Lưu ý Next 16:** `cacheComponents` bật → phần đọc cookie đặt trong `<Suspense>` (xem `docs/app/guides/authentication-with-cache-components.md`); `/admin` không nằm dưới `[lang]`, giao diện tiếng Việt
- **Ngoài phạm vi:** proxy chặn `/admin/*` + e2e (S04-2), CRUD (S05), GitHub OAuth

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Unit test `isAdmin`: đúng role + đúng email → true; sai email / role nằm ở `user_metadata` / thiếu `ADMIN_EMAIL` → false
- [x] Unit test validate email của Server Action
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [ ] Thử thật trên local: nhận mail, đăng nhập, đăng xuất (người dùng bấm link)
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [ ] Cập nhật trạng thái trong `tasks/INDEX.md`

## 6. Kết quả (02/01/2027)
- Unit test `isAdmin` + `loginEmail`; `pnpm lint/typecheck/test/build` pass; `pnpm test:e2e` 10/10.
- `next start` không env: `/admin` → chuyển `/admin/login`; `/auth/callback?code=x` → `/admin/login?error=1`.
- Review: (1) form có thể bị spam làm hết quota email Supabase → ghi `shortcut:`, thêm CAPTCHA Turnstile hoặc rate limit E02-S07 sau; (2) thiếu env làm `/admin` 500 → `createClient()` trả `null`, không bọc try/catch quanh `cookies()`.
- Còn lại: người dùng cấu hình Supabase (tắt sign up, tạo user + `app_metadata.role`, Redirect URLs) + `ADMIN_EMAIL` trên Vercel, rồi thử đăng nhập thật.
