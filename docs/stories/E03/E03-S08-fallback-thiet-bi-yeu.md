---
id: E03-S08
epic: E03
title: "Phát hiện thiết bị yếu → Quick View"
status: todo # todo | in-progress | done
priority: must
estimate: S # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E03-S01]
---

# E03-S08 · Phát hiện thiết bị yếu → Quick View

> Epic: [E03 · Thế giới 3D cơ bản](../../epics/E03-the-gioi-3d.md)

**Là** nhà tuyển dụng, **tôi muốn** không bị kẹt ở trang 3D giật lag, **để** vẫn xem được hồ sơ.

## Tiêu chí chấp nhận
- [ ] Không có WebGL → chuyển Quick View kèm thông báo
- [ ] FPS thấp kéo dài → gợi ý chuyển Quick View hoặc giảm chất lượng
- [ ] Tôn trọng `prefers-reduced-motion`

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E03-the-gioi-3d.md](../../epics/E03-the-gioi-3d.md)
