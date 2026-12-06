---
id: E05-S01
epic: E05
title: "Pipeline embedding → pgvector"
status: todo # todo | in-progress | done
priority: must
estimate: M # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E02-S02]
---

# E05-S01 · Pipeline embedding → pgvector

> Epic: [E05 · NPC AI hướng dẫn viên](../../epics/E05-npc-ai.md)

**Là** lập trình viên (Gon), **tôi muốn** nội dung CV và README dự án được chia nhỏ và nhúng vector, **để** NPC truy xuất đúng thông tin.

## Tiêu chí chấp nhận
- [ ] Bật extension pgvector, bảng `documents`
- [ ] Script chia đoạn + tạo embedding + upsert
- [ ] Chạy lại khi nội dung thay đổi (seed / CMS)
- [ ] Hàm tìm kiếm tương đồng (RPC)

## Ghi chú kỹ thuật
- Code đặt trong `packages/ai`

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E05-npc-ai.md](../../epics/E05-npc-ai.md)
