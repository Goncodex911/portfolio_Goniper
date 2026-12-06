---
id: E05-S02
epic: E05
title: "API chat RAG có streaming"
status: todo # todo | in-progress | done
priority: must
estimate: L # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E05-S01]
---

# E05-S02 · API chat RAG có streaming

> Epic: [E05 · NPC AI hướng dẫn viên](../../epics/E05-npc-ai.md)

**Là** nhà tuyển dụng, **tôi muốn** hỏi về ứng viên và nhận câu trả lời ngay, **để** tiết kiệm thời gian đọc.

## Tiêu chí chấp nhận
- [ ] `/api/chat` truy xuất → trả lời có trích nguồn
- [ ] Streaming từng phần
- [ ] Trả lời theo ngôn ngữ câu hỏi
- [ ] Không gọi LLM từ client

## Ghi chú kỹ thuật
- Vercel AI SDK

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E05-npc-ai.md](../../epics/E05-npc-ai.md)
