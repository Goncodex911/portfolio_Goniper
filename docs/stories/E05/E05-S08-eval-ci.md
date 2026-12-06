---
id: E05-S08
epic: E05
title: "Bộ đánh giá (eval) trong CI"
status: todo # todo | in-progress | done
priority: should
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E05-S04]
---

# E05-S08 · Bộ đánh giá (eval) trong CI

> Epic: [E05 · NPC AI hướng dẫn viên](../../epics/E05-npc-ai.md)

**Là** lập trình viên (Gon), **tôi muốn** đo chất lượng câu trả lời tự động, **để** sửa prompt không làm giảm chất lượng.

## Tiêu chí chấp nhận
- [ ] 20–30 câu hỏi mẫu + tiêu chí đúng
- [ ] Script eval chấm điểm
- [ ] Chạy thủ công hoặc theo lịch (tránh tốn quota mỗi lần push)

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E05-npc-ai.md](../../epics/E05-npc-ai.md)
