---
id: E00
title: "Chuẩn bị nội dung & môi trường"
phase: 0
status: in-progress # todo | in-progress | done
---

# E00 · Chuẩn bị nội dung & môi trường

**Giai đoạn:** 0 trong [PLAN.md](../../PLAN.md) · **Chứng minh năng lực:** Nền tảng

## Mục tiêu
Có đủ nội dung CV, môi trường và tài khoản cần thiết trước khi viết code.

## Phạm vi
**Trong phạm vi**
- Thu thập nội dung CV (VI + EN)
- Git SSH, kết nối repo
- Tài khoản dịch vụ miễn phí
- Phác thảo bản đồ & phong cách hình ảnh
- Chốt các quyết định mở

**Ngoài phạm vi**
- Viết code ứng dụng

## Stories
| Trạng thái | ID | Story | Ưu tiên | Ước lượng | Phụ thuộc |
|---|---|---|---|---|---|
| ✅ | E00-S01 | [Thu thập nội dung CV](../stories/E00/E00-S01-thu-thap-noi-dung-cv.md) | Must | M | — |
| ✅ | E00-S02 | [Cấu hình Git SSH & kết nối repo](../stories/E00/E00-S02-git-ssh-ket-noi-repo.md) | Must | S | — |
| ⬜ | E00-S03 | [Đăng ký tài khoản dịch vụ miễn phí](../stories/E00/E00-S03-tai-khoan-dich-vu.md) | Must | S | — |
| ⬜ | E00-S04 | [Phác thảo bản đồ đảo & phong cách hình ảnh](../stories/E00/E00-S04-phac-thao-ban-do.md) | Should | M | — |
| ✅ | E00-S05 | [Chốt các quyết định mở](../stories/E00/E00-S05-chot-quyet-dinh.md) | Must | S | 1 |

Trạng thái: ⬜ todo · 🟨 in-progress · ✅ done

## Định nghĩa hoàn thành (Epic)
- [ ] Phần A của RESOURCES.md đã điền đủ
- [ ] Push được lên GitHub qua SSH
- [ ] Các quyết định ở mục 6 PLAN.md đã chốt
- [ ] Toàn bộ story **Must** đã xong
- [ ] Đã deploy và kiểm tra trên bản production
