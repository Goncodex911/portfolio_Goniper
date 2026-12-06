---
id: E05
title: "NPC AI hướng dẫn viên"
phase: 5
status: todo # todo | in-progress | done
---

# E05 · NPC AI hướng dẫn viên

**Giai đoạn:** 5 trong [PLAN.md](../../PLAN.md) · **Chứng minh năng lực:** AI

## Mục tiêu
NPC trả lời câu hỏi về Gon dựa trên dữ liệu thật (RAG), điều khiển được thế giới và so khớp mô tả công việc — miễn phí và không bao giờ làm hỏng trải nghiệm.

## Phạm vi
**Trong phạm vi**
- Embedding + pgvector
- Chat RAG streaming
- Rate limit, cache, fallback
- Guardrails
- Function calling
- UI chat
- JD Matching
- Eval

**Ngoài phạm vi**
- Giọng nói (tuỳ chọn sau)

## Stories
| Trạng thái | ID | Story | Ưu tiên | Ước lượng | Phụ thuộc |
|---|---|---|---|---|---|
| ⬜ | E05-S01 | [Pipeline embedding → pgvector](../stories/E05/E05-S01-embedding-pgvector.md) | Must | M | E02-S02 |
| ⬜ | E05-S02 | [API chat RAG có streaming](../stories/E05/E05-S02-api-chat-rag.md) | Must | L | E05-S01 |
| ⬜ | E05-S03 | [Rate limit, cache & chuỗi fallback](../stories/E05/E05-S03-rate-limit-fallback.md) | Must | M | E05-S02 |
| ⬜ | E05-S04 | [Guardrails](../stories/E05/E05-S04-guardrails.md) | Must | M | E05-S02 |
| ⬜ | E05-S05 | [Function calling điều khiển thế giới](../stories/E05/E05-S05-function-calling.md) | Should | M | E05-S02, E04-S10 |
| ⬜ | E05-S06 | [Giao diện chat (NPC 3D & Quick View)](../stories/E05/E05-S06-ui-chat.md) | Must | M | E05-S02 |
| ⬜ | E05-S07 | [So khớp mô tả công việc (JD Matching)](../stories/E05/E05-S07-jd-matching.md) | Should | L | E05-S02 |
| ⬜ | E05-S08 | [Bộ đánh giá (eval) trong CI](../stories/E05/E05-S08-eval-ci.md) | Should | M | E05-S04 |

Trạng thái: ⬜ todo · 🟨 in-progress · ✅ done

## Định nghĩa hoàn thành (Epic)
- [ ] Trả lời đúng, có dẫn nguồn, không bịa
- [ ] Hết quota vẫn trả lời bằng FAQ
- [ ] Eval pass trong CI
- [ ] Toàn bộ story **Must** đã xong
- [ ] Đã deploy và kiểm tra trên bản production
