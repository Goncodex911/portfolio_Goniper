---
id: E02-S05
epic: E02
title: "CMS: thêm/sửa/xoá nội dung"
status: todo # todo | in-progress | done
priority: must
estimate: L # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E02-S04, E02-S03]
---

# E02-S05 · CMS: thêm/sửa/xoá nội dung

> Epic: [E02 · Backend & CMS](../../epics/E02-backend-cms.md)

**Là** chủ portfolio (Gon), **tôi muốn** quản lý 8 loại nội dung trong /admin, **để** cập nhật CV mà không cần sửa code.

## Tiêu chí chấp nhận
- [ ] Bảng danh sách + form cho từng loại, validate bằng Zod
- [ ] Form có cả trường VI và EN
- [ ] Lưu xong tự gọi revalidate
- [ ] Sắp xếp thứ tự hiển thị

## Ghi chú kỹ thuật
- Dùng Server Actions + shadcn form

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E02-backend-cms.md](../../epics/E02-backend-cms.md)
