---
id: E06
title: "App Mobile (Expo)"
phase: 6
status: todo # todo | in-progress | done
---

# E06 · App Mobile (Expo)

**Giai đoạn:** 6 trong [PLAN.md](../../PLAN.md) · **Chứng minh năng lực:** Mobile

## Mục tiêu
App Android cài được, dùng chung dữ liệu và schema với web, có chat NPC.

## Phạm vi
**Trong phạm vi**
- Expo trong monorepo
- Các màn hình nội dung
- Chat NPC
- Offline, dark mode, animation
- Build APK + phát hành

**Ngoài phạm vi**
- Phát hành App Store / Google Play (có phí)

## Stories
| Trạng thái | ID | Story | Ưu tiên | Ước lượng | Phụ thuộc |
|---|---|---|---|---|---|
| ⬜ | E06-S01 | [Khởi tạo Expo trong monorepo](../stories/E06/E06-S01-khoi-tao-expo.md) | Must | M | E01-S03 |
| ⬜ | E06-S02 | [Nguồn dữ liệu cho mobile](../stories/E06/E06-S02-nguon-du-lieu-mobile.md) | Must | S | E06-S01, E02-S03 |
| ⬜ | E06-S03 | [Màn hình Hồ sơ & Timeline](../stories/E06/E06-S03-man-hinh-ho-so-timeline.md) | Must | M | E06-S02 |
| ⬜ | E06-S04 | [Màn hình Dự án, Kỹ năng, Chứng chỉ & Giải thưởng](../stories/E06/E06-S04-man-hinh-du-an-ky-nang.md) | Must | M | E06-S02 |
| ⬜ | E06-S05 | [Chat NPC trên mobile](../stories/E06/E06-S05-chat-mobile.md) | Should | M | E06-S01, E05-S02 |
| ⬜ | E06-S06 | [Offline cache, dark mode & animation](../stories/E06/E06-S06-offline-theme-animation.md) | Should | M | E06-S03 |
| ⬜ | E06-S07 | [Build APK & phát hành](../stories/E06/E06-S07-build-apk-phat-hanh.md) | Must | S | E06-S04 |
| ⬜ | E06-S08 | [Video demo (cho iPhone)](../stories/E06/E06-S08-video-demo.md) | Should | S | E06-S07 |

Trạng thái: ⬜ todo · 🟨 in-progress · ✅ done

## Định nghĩa hoàn thành (Epic)
- [ ] APK cài được trên Android
- [ ] Dữ liệu đồng bộ với web
- [ ] Có video demo cho iPhone
- [ ] Toàn bộ story **Must** đã xong
- [ ] Đã deploy và kiểm tra trên bản production
