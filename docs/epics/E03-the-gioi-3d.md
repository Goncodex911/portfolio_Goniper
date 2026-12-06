---
id: E03
title: "Thế giới 3D cơ bản"
phase: 3
status: todo # todo | in-progress | done
---

# E03 · Thế giới 3D cơ bản

**Giai đoạn:** 3 trong [PLAN.md](../../PLAN.md) · **Chứng minh năng lực:** 3D · Frontend nâng cao

## Mục tiêu
Nhân vật đi lại mượt trên hòn đảo 3D, chạy tốt trên laptop phổ thông và điện thoại.

## Phạm vi
**Trong phạm vi**
- Route /world + loading
- Môi trường, địa hình, nhân vật
- Điều khiển, camera, vật lý
- Fallback thiết bị yếu
- Ngân sách hiệu năng

**Ngoài phạm vi**
- Nội dung từng khu (E04)
- Shader nâng cao (E04)

## Stories
| Trạng thái | ID | Story | Ưu tiên | Ước lượng | Phụ thuộc |
|---|---|---|---|---|---|
| ⬜ | E03-S01 | [Route /world, Canvas & màn hình loading](../stories/E03/E03-S01-route-world-loading.md) | Must | S | E01-S06 |
| ⬜ | E03-S02 | [Ánh sáng, bầu trời & môi trường](../stories/E03/E03-S02-moi-truong-anh-sang.md) | Must | S | E03-S01 |
| ⬜ | E03-S03 | [Địa hình hòn đảo](../stories/E03/E03-S03-dia-hinh-dao.md) | Must | L | E03-S02, E00-S04 |
| ⬜ | E03-S04 | [Nhân vật & animation](../stories/E03/E03-S04-nhan-vat-animation.md) | Must | M | E03-S01 |
| ⬜ | E03-S05 | [Điều khiển bàn phím & joystick mobile](../stories/E03/E03-S05-dieu-khien.md) | Must | M | E03-S04 |
| ⬜ | E03-S06 | [Camera bám theo nhân vật](../stories/E03/E03-S06-camera-follow.md) | Must | S | E03-S05 |
| ⬜ | E03-S07 | [Vật lý & va chạm (Rapier)](../stories/E03/E03-S07-vat-ly-va-cham.md) | Must | M | E03-S03, E03-S05 |
| ⬜ | E03-S08 | [Phát hiện thiết bị yếu → Quick View](../stories/E03/E03-S08-fallback-thiet-bi-yeu.md) | Must | S | E03-S01 |
| ⬜ | E03-S09 | [Đo & giữ ngân sách hiệu năng](../stories/E03/E03-S09-ngan-sach-hieu-nang.md) | Should | S | E03-S07 |

Trạng thái: ⬜ todo · 🟨 in-progress · ✅ done

## Định nghĩa hoàn thành (Epic)
- [ ] ≥ 50 FPS trên laptop phổ thông
- [ ] Tải lần đầu ≤ 5 MB
- [ ] Điều khiển được trên mobile
- [ ] Toàn bộ story **Must** đã xong
- [ ] Đã deploy và kiểm tra trên bản production
