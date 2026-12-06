---
id: E06-S07
epic: E06
title: "Build APK & phát hành"
status: todo # todo | in-progress | done
priority: must
estimate: S # S ≈ ≤ nửa ngày · M ≈ 1–2 ngày · L ≈ 3–5 ngày
depends_on: [E06-S04]
---

# E06-S07 · Build APK & phát hành

> Epic: [E06 · App Mobile (Expo)](../../epics/E06-mobile.md)

**Là** nhà tuyển dụng, **tôi muốn** tải và cài app qua link hoặc QR, **để** thử app thật.

## Tiêu chí chấp nhận
- [ ] `eas build -p android --profile preview`
- [ ] APK đính kèm GitHub Releases
- [ ] QR trong Quick View và Bến cảng

## Định nghĩa hoàn thành
- [ ] Đạt toàn bộ tiêu chí chấp nhận
- [ ] `/verify` pass (lint, typecheck, test, build)
- [ ] Có test cho logic mới không tầm thường
- [ ] Đánh dấu ✅ story trong [E06-mobile.md](../../epics/E06-mobile.md)
