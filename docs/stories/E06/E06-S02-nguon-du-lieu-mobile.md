---
id: E06-S02
epic: E06
title: "Nguồn dữ liệu cho mobile"
status: todo # todo | in-progress | done
priority: must
estimate: S # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E06-S01, E02-S03]
---

# E06-S02 · Nguồn dữ liệu cho mobile

> Epic: [E06 · App Mobile (Expo)](../../epics/E06-mobile.md)

**Là** lập trình viên (Gon), **tôi muốn** mobile đọc dữ liệu từ cùng nguồn với web, **để** nội dung luôn đồng bộ.

## Tiêu chí chấp nhận
- [ ] Đọc qua API web hoặc Supabase (anon, RLS chỉ đọc)
- [ ] Validate bằng Zod schema dùng chung

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E06-mobile.md](../../epics/E06-mobile.md)
