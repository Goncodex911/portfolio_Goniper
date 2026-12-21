---
id: E02-S02
epic: E02
title: "Script seed DB & sinh types"
status: in-progress # todo | in-progress | done
priority: must
estimate: S # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E02-S01, E01-S04]
---

# E02-S02 · Script seed DB & sinh types

> Epic: [E02 · Backend & CMS](../../epics/E02-backend-cms.md)

**Là** lập trình viên (Gon), **tôi muốn** đổ seed data vào DB bằng một lệnh, **để** khôi phục DB bất kỳ lúc nào.

## Tiêu chí chấp nhận
- [ ] `pnpm db:seed` upsert dữ liệu từ `packages/shared`
- [ ] Chạy lại nhiều lần không tạo bản ghi trùng
- [ ] `pnpm db:types` sinh types từ DB

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E02-backend-cms.md](../../epics/E02-backend-cms.md)
