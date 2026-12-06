---
id: E02-S06
epic: E02
title: "Upload ảnh lên Supabase Storage"
status: todo # todo | in-progress | done
priority: should
estimate: S # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E02-S05]
---

# E02-S06 · Upload ảnh lên Supabase Storage

> Epic: [E02 · Backend & CMS](../../epics/E02-backend-cms.md)

**Là** chủ portfolio (Gon), **tôi muốn** tải ảnh dự án/chứng chỉ ngay trong CMS, **để** không phải commit ảnh vào repo.

## Tiêu chí chấp nhận
- [ ] Upload ảnh, giới hạn loại file và dung lượng
- [ ] Bucket public chỉ đọc; ghi cần admin
- [ ] Hiện ảnh xem trước

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E02-backend-cms.md](../../epics/E02-backend-cms.md)
