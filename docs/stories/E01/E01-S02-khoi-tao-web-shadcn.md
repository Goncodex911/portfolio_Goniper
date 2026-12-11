---
id: E01-S02
epic: E01
title: "Khởi tạo apps/web: Next.js + Tailwind + shadcn/ui"
status: done # todo | in-progress | done
priority: must
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E01-S01]
---

# E01-S02 · Khởi tạo apps/web: Next.js + Tailwind + shadcn/ui

> Epic: [E01 · Monorepo & MVP Quick View](../../epics/E01-monorepo-quick-view.md)

**Là** lập trình viên (Gon), **tôi muốn** ứng dụng web Next.js có sẵn bộ component, **để** xây giao diện nhanh và nhất quán.

## Tiêu chí chấp nhận
- [x] Next.js App Router + TypeScript trong `apps/web`
- [x] Tailwind CSS cấu hình xong
- [x] `pnpm dlx shadcn@latest init` + thêm button, card, dialog, tabs, badge
- [x] Cấu hình shadcn MCP cho Claude Code
- [x] `pnpm --filter web dev` chạy được

## Ghi chú kỹ thuật
- Thư mục `apps/web` hiện chỉ có `.gitkeep`, xoá trước khi init nếu tool yêu cầu thư mục trống

## Định nghĩa hoàn thành
- [x] Đạt toàn bộ tiêu chí chấp nhận
- [x] `/verify` pass (lint, typecheck, test, build)
- [x] Có test cho logic mới không tầm thường
- [x] Đánh dấu ✅ story trong [E01-monorepo-quick-view.md](../../epics/E01-monorepo-quick-view.md)
