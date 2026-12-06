---
id: E01-S03
epic: E01
title: "Zod schema cho nội dung CV"
status: todo # todo | in-progress | done
priority: must
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E01-S01]
---

# E01-S03 · Zod schema cho nội dung CV

> Epic: [E01 · Monorepo & MVP Quick View](../../epics/E01-monorepo-quick-view.md)

**Là** lập trình viên (Gon), **tôi muốn** một schema duy nhất cho 8 loại nội dung, **để** web, mobile, API và AI dùng chung kiểu dữ liệu.

## Tiêu chí chấp nhận
- [ ] Schema: Profile, Education, Experience, Project, Skill, Language, Certificate, Award
- [ ] Trường văn bản hỗ trợ đa ngôn ngữ `{ vi, en }`
- [ ] Project có `zone: fullstack | mobile | ai`
- [ ] Export cả type TypeScript (`z.infer`)
- [ ] Unit test cho schema (dữ liệu hợp lệ / không hợp lệ)

## Ghi chú kỹ thuật
- Đặt trong `packages/shared/src/schema/`

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E01-monorepo-quick-view.md](../../epics/E01-monorepo-quick-view.md)
