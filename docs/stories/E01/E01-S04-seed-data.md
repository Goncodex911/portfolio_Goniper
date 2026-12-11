---
id: E01-S04
epic: E01
title: "Nhập seed data VI/EN"
status: in-progress # todo | in-progress | done
priority: must
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E01-S03, E00-S01]
---

# E01-S04 · Nhập seed data VI/EN

> Epic: [E01 · Monorepo & MVP Quick View](../../epics/E01-monorepo-quick-view.md)

**Là** chủ portfolio (Gon), **tôi muốn** nội dung CV thật nằm trong seed data, **để** Quick View hiển thị đúng thông tin của tôi.

## Tiêu chí chấp nhận
- [ ] Dữ liệu trong `packages/shared/src/seed/` pass schema
- [ ] Đủ cả VI và EN
- [ ] Ảnh đã chuyển `.webp`, rộng tối đa 1600px

## Ghi chú kỹ thuật
- Dùng skill `/add-content`

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E01-monorepo-quick-view.md](../../epics/E01-monorepo-quick-view.md)
