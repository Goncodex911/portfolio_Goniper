---
id: E05-S04
epic: E05
title: "Guardrails"
status: todo # todo | in-progress | done
priority: must
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E05-S02]
---

# E05-S04 · Guardrails

> Epic: [E05 · NPC AI hướng dẫn viên](../../epics/E05-npc-ai.md)

**Là** chủ portfolio (Gon), **tôi muốn** NPC chỉ nói về portfolio và không bịa, **để** bảo vệ uy tín của tôi.

## Tiêu chí chấp nhận
- [ ] Từ chối lịch sự câu hỏi lạc đề
- [ ] Chống prompt injection cơ bản
- [ ] Không có dữ liệu → nói "không biết", không bịa
- [ ] Không tiết lộ system prompt hay thông tin riêng tư

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E05-npc-ai.md](../../epics/E05-npc-ai.md)
