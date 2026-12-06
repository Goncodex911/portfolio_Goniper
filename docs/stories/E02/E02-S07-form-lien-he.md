---
id: E02-S07
epic: E02
title: "Form liên hệ"
status: todo # todo | in-progress | done
priority: must
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E02-S01]
---

# E02-S07 · Form liên hệ

> Epic: [E02 · Backend & CMS](../../epics/E02-backend-cms.md)

**Là** nhà tuyển dụng, **tôi muốn** gửi tin nhắn trực tiếp từ portfolio, **để** liên hệ nhanh mà không cần mở email.

## Tiêu chí chấp nhận
- [ ] Validate Zod phía server
- [ ] Honeypot + rate limit Upstash theo IP
- [ ] Lưu vào `messages` và gửi email qua Resend
- [ ] Thông báo thành công / lỗi rõ ràng

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E02-backend-cms.md](../../epics/E02-backend-cms.md)
