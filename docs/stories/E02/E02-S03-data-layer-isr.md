---
id: E02-S03
epic: E02
title: "Lớp truy cập dữ liệu + ISR"
status: in-progress # todo | in-progress | done
priority: must
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E02-S02]
---

# E02-S03 · Lớp truy cập dữ liệu + ISR

> Epic: [E02 · Backend & CMS](../../epics/E02-backend-cms.md)

**Là** nhà tuyển dụng, **tôi muốn** trang luôn tải nhanh và không lỗi, **để** trải nghiệm không phụ thuộc trạng thái DB.

## Tiêu chí chấp nhận
- [ ] Quick View đọc từ DB qua một data layer, render tĩnh
- [ ] Endpoint revalidate bảo vệ bằng `REVALIDATE_SECRET`
- [ ] DB lỗi lúc build → fallback seed data

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E02-backend-cms.md](../../epics/E02-backend-cms.md)
