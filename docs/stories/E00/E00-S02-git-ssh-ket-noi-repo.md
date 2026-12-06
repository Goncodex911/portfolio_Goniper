---
id: E00-S02
epic: E00
title: "Cấu hình Git SSH & kết nối repo"
status: done # todo | in-progress | done
priority: must
estimate: S # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: []
---

# E00-S02 · Cấu hình Git SSH & kết nối repo

> Epic: [E00 · Chuẩn bị nội dung & môi trường](../../epics/E00-chuan-bi.md)

**Là** lập trình viên (Gon), **tôi muốn** đẩy code lên GitHub ổn định, **để** tránh lỗi SSL `SEC_E_UNTRUSTED_ROOT` khi dùng HTTPS.

## Tiêu chí chấp nhận
- [x] Tạo SSH key ed25519 và thêm vào GitHub
- [x] `ssh -T git@github.com` chào đúng tài khoản
- [x] Remote `origin` dùng URL SSH
- [x] Commit đầu tiên (PLAN, docs, cấu hình Claude) đã đi qua nhánh `feat/*` → `develop`

## Ghi chú kỹ thuật
- Xem lệnh mẫu ở PLAN.md Giai đoạn 0

## Định nghĩa hoàn thành
- [x] Đạt toàn bộ tiêu chí chấp nhận
- [x] Đánh dấu ✅ story trong [E00-chuan-bi.md](../../epics/E00-chuan-bi.md)
