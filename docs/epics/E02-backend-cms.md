---
id: E02
title: "Backend & CMS"
phase: 2
status: in-progress # todo | in-progress | done
---

# E02 · Backend & CMS

**Giai đoạn:** 2 trong [PLAN.md](../../PLAN.md) · **Chứng minh năng lực:** Fullstack

## Mục tiêu
Nội dung nằm trong Supabase, quản lý qua trang /admin, có form liên hệ và thống kê — tất cả miễn phí.

## Phạm vi
**Trong phạm vi**
- Supabase: schema, RLS, seed
- SSG/ISR + revalidate
- Auth admin + CRUD + upload
- Form liên hệ
- Analytics + dashboard
- Keep-alive

**Ngoài phạm vi**
- AI (E05)
- Realtime multiplayer (E07)

## Stories
| Trạng thái | ID | Story | Ưu tiên | Ước lượng | Phụ thuộc |
|---|---|---|---|---|---|
| ✅ | E02-S01 | [Supabase: migrations & RLS](../stories/E02/E02-S01-supabase-migrations-rls.md) | Must | M | E01-S03 |
| ✅ | E02-S02 | [Script seed DB & sinh types](../stories/E02/E02-S02-seed-db-gen-types.md) | Must | S | E02-S01, E01-S04 |
| 🟨 | E02-S03 | [Lớp truy cập dữ liệu + ISR](../stories/E02/E02-S03-data-layer-isr.md) | Must | M | E02-S02 |
| ⬜ | E02-S04 | [Đăng nhập trang quản trị](../stories/E02/E02-S04-auth-admin.md) | Must | S | E02-S01 |
| ⬜ | E02-S05 | [CMS: thêm/sửa/xoá nội dung](../stories/E02/E02-S05-cms-crud.md) | Must | L | E02-S04, E02-S03 |
| ⬜ | E02-S06 | [Upload ảnh lên Supabase Storage](../stories/E02/E02-S06-upload-anh.md) | Should | S | E02-S05 |
| ⬜ | E02-S07 | [Form liên hệ](../stories/E02/E02-S07-form-lien-he.md) | Must | M | E02-S01 |
| ⬜ | E02-S08 | [Ghi sự kiện & dashboard thống kê](../stories/E02/E02-S08-analytics-dashboard.md) | Could | M | E02-S04 |
| ✅ | E02-S09 | [Workflow giữ Supabase hoạt động](../stories/E02/E02-S09-keep-alive.md) | Must | S | E02-S01 |
| ⬜ | E02-S10 | [Sổ lưu bút (guestbook)](../stories/E02/E02-S10-guestbook.md) | Could | M | E02-S04, E02-S07 |

Trạng thái: ⬜ todo · 🟨 in-progress · ✅ done

## Định nghĩa hoàn thành (Epic)
- [ ] Sửa nội dung trong /admin → trang công khai tự cập nhật
- [ ] Mọi bảng bật RLS
- [ ] Trang công khai vẫn chạy khi DB tạm dừng
- [ ] Toàn bộ story **Must** đã xong
- [ ] Đã deploy và kiểm tra trên bản production
