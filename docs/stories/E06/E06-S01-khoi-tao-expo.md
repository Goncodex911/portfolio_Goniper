---
id: E06-S01
epic: E06
title: "Khởi tạo Expo trong monorepo"
status: todo # todo | in-progress | done
priority: must
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E01-S03]
---

# E06-S01 · Khởi tạo Expo trong monorepo

> Epic: [E06 · App Mobile (Expo)](../../epics/E06-mobile.md)

**Là** lập trình viên (Gon), **tôi muốn** app Expo dùng được `packages/shared`, **để** không viết lại schema và chuỗi giao diện.

## Tiêu chí chấp nhận
- [ ] `apps/mobile` với Expo Router + TypeScript
- [ ] Import được `packages/shared`
- [ ] Chạy trên Expo Go

## Ghi chú kỹ thuật
- Xem hướng dẫn monorepo của Expo; có thể cần `node-linker=hoisted`

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E06-mobile.md](../../epics/E06-mobile.md)
