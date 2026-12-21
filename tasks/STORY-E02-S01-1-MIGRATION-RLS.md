# STORY-E02-S01-1: Migration 10 bảng + RLS, có test quyền

> Story gốc: [E02-S01 · Supabase: migrations & RLS](../docs/stories/E02/E02-S01-supabase-migrations-rls.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** lập trình viên (Gon)
- **Tôi muốn:** bảng DB khớp với Zod schema và được bảo vệ bằng RLS
- **Để:** dữ liệu an toàn ngay cả khi lộ anon key

## 2. Tiền điều kiện
- E01-S03 ✅ (schema trong `packages/shared/src/schema/index.ts`)
- Docker Desktop đang chạy (đã cài, hiện đang tắt) để chạy Postgres local. Không cần project Supabase trên cloud.

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given DB local trống · When chạy migration · Then có 8 bảng nội dung (`profile`, `education`, `experience`, `projects`, `skills`, `languages`, `certificates`, `awards`) + `messages`, `events`; mọi bảng trong `public` đều bật RLS
- **AC2:** Given role `anon`, hoặc `authenticated` không phải admin · When truy vấn bảng nội dung · Then SELECT được; INSERT/UPDATE/DELETE không thay đổi được dữ liệu
- **AC3:** Given JWT có `app_metadata.role = "admin"` · When SELECT/INSERT/UPDATE/DELETE bảng nội dung · Then thành công
- **AC4:** Given `anon` hoặc user thường · When đọc hoặc ghi `messages`, `events` · Then bị chặn; admin đọc được cả hai
- **AC5:** Given user tự đặt `user_metadata.role = "admin"` · When ghi bảng nội dung · Then vẫn bị chặn
- **AC6:** Given push lên GitHub · When CI chạy · Then test quyền chạy trong một job riêng, song song với job `ci`

## 4. Phạm vi kỹ thuật
- **Tạo:** `supabase/config.jsonc` (từ `supabase init`), `supabase/migrations/<timestamp>_content_and_inbox.sql`, `supabase/tests/rls.test.sql` (pgTAP)
- **Sửa:** `package.json` (devDependency `supabase` ghim phiên bản, script `db:test`), `pnpm-workspace.yaml` nếu CLI cần chạy build script, `.github/workflows/ci.yml` (job `db`), `CLAUDE.md` (lệnh mới), `docs/architecture.md` (ADR); xóa `supabase/migrations/.gitkeep`
- **Quyết định thiết kế:**
  - **Admin nhận diện bằng `app_metadata.role`** trong JWT, vì user không tự sửa được trường này. RLS không đọc được biến môi trường `ADMIN_EMAIL`; gán quyền cho tài khoản thật làm ở E02-S04.
  - **Trường song ngữ** lưu `jsonb` dạng `{en, vi}` như Zod, có CHECK đủ hai khóa. Ngày giữ dạng `YYYY-MM`.
  - **`position`** (int) ở các bảng danh sách để S05 sắp xếp. `skills`, `languages` thêm khóa `id` dạng text vì schema hiện chưa có; giá trị do script seed (S02) đặt.
  - **`profile`** chỉ chứa được một dòng. Không có cột số điện thoại hay ngày sinh.
  - **Viết rõ `GRANT`/`REVOKE`** cho từng bảng, không dựa vào quyền mặc định của project: Supabase đã đổi mặc định này cho project mới trong năm 2026.
  - **`messages`, `events` không cho `anon` ghi trực tiếp.** Server sẽ ghi (S07, S08), nếu không rate limit sẽ bị vượt qua bằng anon key.
- **Ngoài phạm vi:** bảng `guestbook` (có trong `PLAN.md` nhưng chưa có story nào dùng), `documents`/pgvector (E05), seed và sinh types (S02), đăng nhập (S04), Storage (S06)

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] pgTAP cho AC1–AC5, gồm một test quét **mọi** bảng `public` để bảng mới quên bật RLS sẽ làm test lỗi
- [x] `pnpm db:test` pass local; `pnpm lint && pnpm typecheck && pnpm test` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
