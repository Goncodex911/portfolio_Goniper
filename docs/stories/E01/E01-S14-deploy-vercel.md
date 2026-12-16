---
id: E01-S14
epic: E01
title: "Deploy Vercel & kiểm tra Lighthouse"
status: done # todo | in-progress | done
priority: must
estimate: S # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E01-S11, E01-S12, E01-S13]
---

# E01-S14 · Deploy Vercel & kiểm tra Lighthouse

> Epic: [E01 · Monorepo & MVP Quick View](../../epics/E01-monorepo-quick-view.md)

**Là** nhà tuyển dụng, **tôi muốn** truy cập portfolio qua một đường link, **để** xem hồ sơ ở bất kỳ đâu.

## Tiêu chí chấp nhận
- [x] Project Vercel trỏ vào `apps/web`, tự deploy khi push `main`
- [x] Lighthouse ≥ 90 (Performance, Accessibility, Best Practices, SEO)
- [x] Cập nhật link vào README và GitHub profile

## Định nghĩa hoàn thành
- [x] Đạt toàn bộ tiêu chí chấp nhận
- [x] `/verify` pass (lint, typecheck, test, build)
- [x] Có test cho logic mới không tầm thường
- [x] Đánh dấu ✅ story trong [E01-monorepo-quick-view.md](../../epics/E01-monorepo-quick-view.md)
