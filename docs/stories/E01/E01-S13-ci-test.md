---
id: E01-S13
epic: E01
title: "CI GitHub Actions + nền tảng test"
status: in-progress # todo | in-progress | done
priority: must
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E01-S01]
---

# E01-S13 · CI GitHub Actions + nền tảng test

> Epic: [E01 · Monorepo & MVP Quick View](../../epics/E01-monorepo-quick-view.md)

**Là** lập trình viên (Gon), **tôi muốn** mỗi lần push đều được kiểm tra tự động, **để** không đưa lỗi lên production.

## Tiêu chí chấp nhận
- [ ] Vitest cấu hình cho packages và web
- [ ] Playwright: 1 test E2E mở Quick View
- [ ] Workflow `ci.yml`: install → lint → typecheck → test → build
- [ ] Cache pnpm + Turborepo

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E01-monorepo-quick-view.md](../../epics/E01-monorepo-quick-view.md)
