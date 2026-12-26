---
id: E02-S09
epic: E02
title: "Workflow giữ Supabase hoạt động"
status: in-progress # todo | in-progress | done
priority: must
estimate: S # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E02-S01]
---

# E02-S09 · Workflow giữ Supabase hoạt động

> Epic: [E02 · Backend & CMS](../../epics/E02-backend-cms.md)

**Là** lập trình viên (Gon), **tôi muốn** DB không bị tạm dừng do không có truy cập, **để** tính năng động luôn sẵn sàng.

## Tiêu chí chấp nhận
- [ ] `.github/workflows/keep-alive.yml` chạy cron vài ngày một lần
- [ ] Dùng secrets GitHub, không lộ khóa

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E02-backend-cms.md](../../epics/E02-backend-cms.md)
