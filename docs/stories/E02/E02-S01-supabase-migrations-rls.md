---
id: E02-S01
epic: E02
title: "Supabase: migrations & RLS"
status: done # todo | in-progress | done
priority: must
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E01-S03]
---

# E02-S01 · Supabase: migrations & RLS

> Epic: [E02 · Backend & CMS](../../epics/E02-backend-cms.md)

**Là** lập trình viên (Gon), **tôi muốn** bảng DB khớp với Zod schema và được bảo vệ bằng RLS, **để** dữ liệu an toàn ngay cả khi lộ anon key.

## Tiêu chí chấp nhận
- [x] `supabase/migrations` cho 8 bảng nội dung + `messages`, `events`
- [x] RLS: public chỉ SELECT nội dung; chỉ admin INSERT/UPDATE/DELETE
- [x] `messages` chỉ admin đọc
- [x] Migration chạy được bằng `supabase db push`

## Định nghĩa hoàn thành
- [x] Đạt toàn bộ tiêu chí chấp nhận
- [x] `/verify` pass (lint, typecheck, test, build)
- [x] Có test cho logic mới không tầm thường
- [x] Đánh dấu ✅ story trong [E02-backend-cms.md](../../epics/E02-backend-cms.md)
