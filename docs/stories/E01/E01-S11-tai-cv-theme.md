---
id: E01-S11
epic: E01
title: "Nút tải CV & dark/light mode"
status: in-progress # todo | in-progress | done
priority: must
estimate: S # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E01-S07]
---

# E01-S11 · Nút tải CV & dark/light mode

> Epic: [E01 · Monorepo & MVP Quick View](../../epics/E01-monorepo-quick-view.md)

**Là** nhà tuyển dụng, **tôi muốn** tải CV PDF và chọn giao diện sáng/tối, **để** lưu hồ sơ vào hệ thống tuyển dụng.

## Tiêu chí chấp nhận
- [ ] Nút "Tải CV" luôn hiển thị, đúng ngôn ngữ đang xem
- [ ] Dark/light theo hệ thống, có nút đổi
- [ ] Không nhấp nháy theme khi tải trang

## Quyết định (16/12/2026)
- CV PDF **tạo từ `cvData`** (EN + VI), không dùng `CVProfile_HieuThuan.pdf` (có số điện thoại, lỗi chính tả). PDF không chứa số điện thoại/ngày sinh — giống web.

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E01-monorepo-quick-view.md](../../epics/E01-monorepo-quick-view.md)
