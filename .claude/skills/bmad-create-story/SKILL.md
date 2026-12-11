---
name: bmad-create-story
description: >-
  Phân rã một story trong docs/stories thành các task story chi tiết chuẩn BMad, lưu vào tasks/.
  Kích hoạt khi người dùng gọi "bmad create story", "bmad creative story", "create story",
  hoặc trước khi bắt đầu một story chưa được phân rã (bước 1 của quy trình bắt buộc trong CLAUDE.md).
---

# BMad Create Story — phân rã story thành task

Đầu vào: một story `docs/stories/E0x/E0x-Syy-<slug>.md` (hoặc ID `E0x-Syy`).
Đầu ra: các file `tasks/STORY-E0x-Syy-<n>-<SLUG>.md` + cập nhật `tasks/INDEX.md`.

## Các bước
1. Đọc story, epic của nó (`docs/epics/`), `docs/architecture.md` và các quy tắc trong `CLAUDE.md`.
   - Kiểm tra `depends_on` đã `done`. Nếu chưa → dừng, báo người dùng.
   - Nếu `tasks/INDEX.md` đã có task của story này → không tạo lại, chỉ báo danh sách hiện có.
2. Đọc code liên quan để biết file nào phải tạo/sửa (không đoán).
3. Chia story thành **1–5 task**, mỗi task làm xong và kiểm tra được trong ≤ nửa ngày.
   Mỗi tiêu chí chấp nhận của story phải thuộc về đúng một task. Story nhỏ → 1 task là đủ.
4. Tạo mỗi task theo mẫu dưới, đánh số `<n>` từ 1, `<SLUG>` viết HOA không dấu nối bằng `-`.
5. Thêm dòng vào `tasks/INDEX.md` (trạng thái ⬜ todo · 🟨 in-progress · ✅ done).
6. Báo người dùng danh sách task + đường dẫn để duyệt **trước khi** chuyển sang `bmad-dev`.

## Mẫu task
```markdown
# STORY-E0x-Syy-<n>: <Tên task>

> Story gốc: [E0x-Syy · <tên>](../docs/stories/E0x/E0x-Syy-<slug>.md) · Trạng thái: todo

## 1. Mô tả (User Story)
- **Là:** <nhà tuyển dụng | người xem | chủ portfolio | lập trình viên>
- **Tôi muốn:** <hành động>
- **Để:** <giá trị>

## 2. Tiền điều kiện
- <task/story phải xong trước, dữ liệu/cấu hình cần có>

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given <điều kiện> · When <hành động> · Then <kết quả kiểm tra được>

## 4. Phạm vi kỹ thuật
- **Tạo/sửa:** <đường dẫn file cụ thể>
- **Package/route liên quan:** <apps/web …, packages/shared …>
- **Ngoài phạm vi:** <những gì KHÔNG làm trong task này>

## 5. Kiểm thử & Định nghĩa hoàn thành
- [ ] Test cho logic mới không tầm thường
- [ ] `pnpm lint && pnpm typecheck && pnpm test` (và `pnpm build` nếu sửa route/cấu hình) pass
- [ ] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [ ] Cập nhật trạng thái trong `tasks/INDEX.md`
```
