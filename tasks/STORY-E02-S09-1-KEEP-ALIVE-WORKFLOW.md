# STORY-E02-S09-1: Workflow `keep-alive.yml` truy vấn Supabase định kỳ

> Story gốc: [E02-S09 · Workflow giữ Supabase hoạt động](../docs/stories/E02/E02-S09-keep-alive.md) · Trạng thái: in-progress

## 1. Mô tả (User Story)
- **Là:** lập trình viên (Gon)
- **Tôi muốn:** một GitHub Action gọi DB production vài ngày một lần
- **Để:** project Supabase gói Free không bị tạm dừng sau ~7 ngày không có truy cập

## 2. Tiền điều kiện
- E02-S01 ✅ (bảng `profile` đọc công khai qua REST)
- Người dùng thêm 2 GitHub secret (Settings → Secrets and variables → Actions): `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`. Không dán vào chat.
- Lưu ý: GitHub chỉ chạy `schedule` từ nhánh mặc định (`main`) → cron chỉ có hiệu lực sau khi PR `develop` → `main` được merge. Trước đó chạy tay bằng `workflow_dispatch` (cũng chỉ hiện khi file có trên `main`), hoặc chạy lệnh curl tương đương ở máy.

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given workflow trên `main` · When cron `0 3 */3 * *` (3 ngày một lần, 03:00 UTC) hoặc `workflow_dispatch` · Then gọi `GET $SUPABASE_URL/rest/v1/profile?select=id` với header `apikey`; job xanh khi HTTP 200 và có đúng 1 dòng
- **AC2:** Given DB tạm dừng/lỗi/khóa sai · When workflow chạy · Then job đỏ (`curl --fail`), GitHub gửi email báo lỗi
- **AC3:** Given log của job · When xem · Then không lộ URL/khóa (đọc từ `secrets`, GitHub tự che); quyền workflow `contents: read`; không in body phản hồi
- **AC4:** Given thiếu secret · When chạy · Then job đỏ với thông báo rõ "missing secret", không gọi URL rỗng

## 4. Phạm vi kỹ thuật
- **Tạo:** `.github/workflows/keep-alive.yml` (một job, không checkout, không cài gì; chỉ `curl` + kiểm tra số dòng)
- **Sửa:** `CLAUDE.md` (dòng về keep-alive + 2 secret), `docs/README.md` nếu có mục workflow
- **Ngoài phạm vi:** ping endpoint web (Vercel không cần), cảnh báo qua kênh khác ngoài email GitHub, chống GitHub tắt cron sau 60 ngày repo không hoạt động (repo đang được commit thường xuyên)

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Chạy lệnh curl của workflow ở máy với anon key thật → 200, 1 dòng; với khóa sai → lỗi (không in khóa)
- [x] `actionlint` (nếu có) hoặc kiểm YAML hợp lệ; `pnpm format:check` pass
- [ ] Sau khi lên `main`: chạy `workflow_dispatch` một lần → xanh (ghi kết quả vào task)
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [ ] Cập nhật trạng thái trong `tasks/INDEX.md`; story E02-S09 ✅ trong epic

## 6. Kết quả (26/12/2026)
- Chạy script của workflow ở máy: khóa đúng → xanh; khóa sai → 401, job đỏ, không in khóa; thiếu secret → đỏ với "missing secret". YAML hợp lệ.
- Review: không có phát hiện. Bỏ `--retry-all-errors` để không thử lại 401.
- Còn lại: sau khi lên `main`, chạy `workflow_dispatch` một lần rồi đánh dấu ✅.
