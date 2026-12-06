---
id: E01-S01
epic: E01
title: "Khởi tạo monorepo pnpm + Turborepo"
status: todo # todo | in-progress | done
priority: must
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E00-S02]
---

# E01-S01 · Khởi tạo monorepo pnpm + Turborepo

> Epic: [E01 · Monorepo & MVP Quick View](../../epics/E01-monorepo-quick-view.md)

**Là** lập trình viên (Gon), **tôi muốn** một monorepo có cấu hình dùng chung, **để** web, mobile và các package chia sẻ code dễ dàng.

## Tiêu chí chấp nhận
- [ ] `pnpm-workspace.yaml`, `turbo.json`, `package.json` gốc
- [ ] `packages/config`: tsconfig (strict), ESLint, Prettier dùng chung
- [ ] Script gốc: `dev`, `lint`, `typecheck`, `test`, `build`
- [ ] `pnpm install` và `pnpm build` chạy không lỗi

## Ghi chú kỹ thuật
- Bật pnpm bằng `corepack enable`
- Cập nhật mục "Lệnh thường dùng" trong CLAUDE.md

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E01-monorepo-quick-view.md](../../epics/E01-monorepo-quick-view.md)
