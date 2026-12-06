---
id: E05-S05
epic: E05
title: "Function calling điều khiển thế giới"
status: todo # todo | in-progress | done
priority: should
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E05-S02, E04-S10]
---

# E05-S05 · Function calling điều khiển thế giới

> Epic: [E05 · NPC AI hướng dẫn viên](../../epics/E05-npc-ai.md)

**Là** nhà tuyển dụng, **tôi muốn** NPC đưa tôi tới đúng dự án / khu vực, **để** xem minh chứng ngay.

## Tiêu chí chấp nhận
- [ ] Tools: `teleport(zone)`, `openProject(id)`, `downloadCV()`
- [ ] Client thực thi tool an toàn (chỉ danh sách cho phép)
- [ ] Trong Quick View: cuộn tới mục tương ứng

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E05-npc-ai.md](../../epics/E05-npc-ai.md)
