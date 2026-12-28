---
id: E02-S10
epic: E02
title: "Sổ lưu bút (guestbook)"
status: todo # todo | in-progress | done
priority: could # must | should | could
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E02-S04, E02-S07]
---

# E02-S10 · Sổ lưu bút (guestbook)

> Epic: [E02 · Backend & CMS](../../epics/E02-backend-cms.md)

**Là** người xem, **tôi muốn** để lại một lời nhắn ngắn hiện công khai trên portfolio, **để** chủ portfolio và người xem khác thấy ai đã ghé qua.

## Tiêu chí chấp nhận
- [ ] Migration bảng `guestbook` (id, created_at, name ≤ 60, message ≤ 280, approved mặc định `false`); bật RLS: anon chỉ đọc dòng `approved = true`; chỉ server (service_role) được thêm; admin duyệt/xóa. Test quyền pgTAP
- [ ] Form gửi lời nhắn qua Server Action: Zod, honeypot + rate limit Upstash (dùng lại của E02-S07); lời nhắn mới ở trạng thái chờ duyệt
- [ ] Danh sách lời nhắn đã duyệt hiện trên trang (đọc qua data layer, có cache tag riêng), không làm chậm Quick View
- [ ] `/admin` có mục duyệt/xóa lời nhắn; duyệt xong trang công khai cập nhật (revalidate)
- [ ] Không lưu IP hay email của người viết

## Ghi chú kỹ thuật
- Phụ thuộc E02-S04 (đăng nhập admin) và E02-S07 (honeypot + rate limit, gửi qua server)
- Duyệt trước khi hiện để tránh spam/nội dung xấu trên trang tuyển dụng
- Thế giới 3D (E03+) có thể đặt một "cuốn sổ" đọc cùng dữ liệu này

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong file epic
