---
id: E04
title: "Khu vực & hệ thống game"
phase: 4
status: todo # todo | in-progress | done
---

# E04 · Khu vực & hệ thống game

**Giai đoạn:** 4 trong [PLAN.md](../../PLAN.md) · **Chứng minh năng lực:** 3D · Game design · Frontend

## Mục tiêu
Toàn bộ nội dung CV khám phá được trong thế giới 3D, có hệ thống game giữ chân người xem.

## Phạm vi
**Trong phạm vi**
- Hệ thống Zone dùng chung
- 9 khu vực
- HUD, minimap, quest log, fast travel
- Thành tựu
- Shader, hiệu ứng, âm thanh
- Tối ưu & accessibility

**Ngoài phạm vi**
- NPC AI (E05)

## Stories
| Trạng thái | ID | Story | Ưu tiên | Ước lượng | Phụ thuộc |
|---|---|---|---|---|---|
| ⬜ | E04-S01 | [Hệ thống Zone dùng chung](../stories/E04/E04-S01-he-thong-zone.md) | Must | M | E03-S07, E02-S03 |
| ⬜ | E04-S02 | [Trạm xuất phát & thẻ nhân vật](../stories/E04/E04-S02-tram-xuat-phat.md) | Must | M | E04-S01 |
| ⬜ | E04-S03 | [Nhà của Gon & hộp thoại NPC (About)](../stories/E04/E04-S03-nha-gon-about.md) | Must | S | E04-S01 |
| ⬜ | E04-S04 | [Thư viện (Học vấn)](../stories/E04/E04-S04-thu-vien-hoc-van.md) | Must | S | E04-S01 |
| ⬜ | E04-S05 | [Thị trấn (Kinh nghiệm)](../stories/E04/E04-S05-thi-tran-kinh-nghiem.md) | Must | M | E04-S01 |
| ⬜ | E04-S06 | [Bục trưng bày dự án (3 vùng)](../stories/E04/E04-S06-buc-trung-bay-du-an.md) | Must | L | E04-S01 |
| ⬜ | E04-S07 | [Cây kỹ năng](../stories/E04/E04-S07-cay-ky-nang.md) | Must | M | E04-S01 |
| ⬜ | E04-S08 | [Bến cảng (Ngoại ngữ)](../stories/E04/E04-S08-ben-cang-ngoai-ngu.md) | Should | S | E04-S01 |
| ⬜ | E04-S09 | [Phòng huy hiệu (Chứng chỉ) & Rương báu (Giải thưởng)](../stories/E04/E04-S09-huy-hieu-ruong-bau.md) | Should | M | E04-S01 |
| ⬜ | E04-S10 | [HUD: minimap, quest log, fast travel](../stories/E04/E04-S10-hud.md) | Must | L | E04-S01 |
| ⬜ | E04-S11 | [Thành tựu & lưu tiến độ](../stories/E04/E04-S11-thanh-tuu.md) | Could | S | E04-S10 |
| ⬜ | E04-S12 | [Shader nước/cỏ, postprocessing, ngày/đêm](../stories/E04/E04-S12-shader-hieu-ung.md) | Should | L | E03-S03 |
| ⬜ | E04-S13 | [Âm thanh](../stories/E04/E04-S13-am-thanh.md) | Could | S | E03-S05 |
| ⬜ | E04-S14 | [Tối ưu hiệu năng & accessibility](../stories/E04/E04-S14-toi-uu-a11y.md) | Must | M | E04-S06, E04-S12 |

Trạng thái: ⬜ todo · 🟨 in-progress · ✅ done

## Định nghĩa hoàn thành (Epic)
- [ ] Khám phá được cả 9 mục
- [ ] Nút Quick View & Tải CV luôn hiển thị
- [ ] Vẫn đạt ngân sách hiệu năng E03
- [ ] Toàn bộ story **Must** đã xong
- [ ] Đã deploy và kiểm tra trên bản production
