---
id: E05-S03
epic: E05
title: "Rate limit, cache & chuỗi fallback"
status: todo # todo | in-progress | done
priority: must
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E05-S02]
---

# E05-S03 · Rate limit, cache & chuỗi fallback

> Epic: [E05 · NPC AI hướng dẫn viên](../../epics/E05-npc-ai.md)

**Là** chủ portfolio (Gon), **tôi muốn** NPC không bị lạm dụng và không ngừng hoạt động, **để** giữ chi phí 0 đồng.

## Tiêu chí chấp nhận
- [ ] Rate limit Upstash (vd. 10 câu/giờ/IP)
- [ ] Cache câu hỏi phổ biến
- [ ] Fallback: Gemini → Groq → FAQ viết sẵn
- [ ] Test cho từng nhánh fallback

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E05-npc-ai.md](../../epics/E05-npc-ai.md)
