# STORY-E02-S01-2: Đưa migration lên project Supabase thật

> Story gốc: [E02-S01 · Supabase: migrations & RLS](../docs/stories/E02/E02-S01-supabase-migrations-rls.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** lập trình viên (Gon)
- **Tôi muốn:** database trên cloud có đúng cấu trúc và quyền như bản đã test
- **Để:** các story sau (seed, ISR, CMS) dùng được ngay

## 2. Tiền điều kiện
- STORY-E02-S01-1 ✅
- **Người dùng làm:** tạo project Supabase gói Free (region Singapore), giữ mật khẩu DB; tự chạy `supabase login` và `supabase link` trong terminal. Không gửi mật khẩu, token hay secret key vào chat.

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given project đã link · When chạy `supabase db push --remote --dry-run` · Then chỉ liệt kê migration của S01-1; người dùng xác nhận trước khi push thật
- **AC2:** Given đã xác nhận · When chạy `supabase db push --remote` · Then thành công; chạy lại báo không còn gì để áp dụng
- **AC3:** Given publishable/anon key · When gọi REST API của project · Then đọc bảng nội dung trả về 200; ghi vào bảng nội dung và đọc `messages` đều bị từ chối
- **AC4:** Given project mới · When kiểm tra Security Advisor trên dashboard · Then không có cảnh báo về RLS cho các bảng này

## 4. Phạm vi kỹ thuật
- **Sửa:** `README.md` hoặc `docs/README.md` (cách link và push), chỉ khi lệnh khác với ghi chú hiện có
- **Lưu ý:** CLI bản 3 mặc định chạy `db push` vào DB **local**, phải thêm `--remote` để vào cloud
- **Ngoài phạm vi:** tự động push migration từ CI, biến môi trường Vercel (S03), seed dữ liệu (S02)

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Kết quả AC1–AC4 ghi vào task, không ghi khóa
- [x] Không có khóa hay mật khẩu nào trong git (`git diff --cached` trước khi commit)
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`; story E02-S01 ✅ trong epic

## 6. Kết quả (21/12/2026)
- Project `portfolio-goniper` (`pzpdxsdlpwkceacdtgln`, Free, Tokyo `ap-northeast-1`). Người dùng tự `supabase login` + `supabase link`; mật khẩu và token không đi qua chat.
- `db push --remote --dry-run` → chỉ `20261220183920_content_and_inbox.sql`; người dùng duyệt → push thành công; chạy lại: "Remote database is up to date".
- REST API với anon key: đọc 8 bảng nội dung → 200; đọc `messages`/`events`, ghi `skills`/`messages`, xóa `awards` → 401 `42501 permission denied`.
- `supabase db advisors --remote --type security --level info` → 0 vấn đề.
