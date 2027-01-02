---
id: E02-S04
epic: E02
title: "Đăng nhập trang quản trị"
status: in-progress # todo | in-progress | done
priority: must
estimate: S # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E02-S01]
---

# E02-S04 · Đăng nhập trang quản trị

> Epic: [E02 · Backend & CMS](../../epics/E02-backend-cms.md)

**Là** chủ portfolio (Gon), **tôi muốn** đăng nhập /admin bằng tài khoản của tôi, **để** chỉ tôi sửa được nội dung.

## Tiêu chí chấp nhận
- [ ] Supabase Auth (magic link hoặc GitHub OAuth)
- [ ] Chỉ email `ADMIN_EMAIL` vào được; người khác bị chặn
- [ ] Middleware bảo vệ toàn bộ `/admin`

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E02-backend-cms.md](../../epics/E02-backend-cms.md)
