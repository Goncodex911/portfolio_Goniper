---
name: bmad-dev
description: >-
  Lập trình một task đã phân rã trong tasks/ theo quy trình bắt buộc của dự án: ponytail khi code,
  ponytail-review khi xong. Kích hoạt khi người dùng gọi "bmad-dev", "bmad dev <task>",
  hoặc yêu cầu bắt đầu code một story/task.
---

# BMad Dev — lập trình một task

Đầu vào: một file `tasks/STORY-E0x-Syy-<n>-*.md` (hoặc mã `E0x-Syy-<n>`).
Nếu người dùng đưa một story `docs/stories/...` chưa có task trong `tasks/INDEX.md` → chạy `bmad-create-story` trước.

## Quy trình
1. Đọc task, story gốc, `CLAUDE.md` (quy tắc bắt buộc, Git) và `apps/web/AGENTS.md` nếu đụng tới Next.js.
2. Đặt trạng thái 🟨 trong `tasks/INDEX.md`; story gốc `status: in-progress` + 🟨 trong bảng epic.
3. Làm việc trên nhánh `feat/<ten-viec>` tách từ `main` (không bao giờ code trực tiếp trên `main`); xong thì PR vào `main`.
4. **Code với ponytail đang bật** (skill `ponytail:ponytail`, mức `full` trừ khi người dùng chọn khác):
   thay đổi nhỏ nhất làm trọn task, dùng lại code/thư viện có sẵn, không thêm thứ không được yêu cầu.
   Không bao giờ cắt: validation ở ranh giới, bảo mật, accessibility, quy tắc trong `CLAUDE.md`.
5. Viết test cho logic mới không tầm thường. Chỉ làm trong **Phạm vi kỹ thuật** của task.
6. Chạy `pnpm lint && pnpm typecheck && pnpm test` (và `pnpm build` nếu sửa route/cấu hình). Sửa tới khi pass.
7. **Review bằng `ponytail:ponytail-review`** trên diff của task. Sửa các phát hiện thật, ghi lại những gì bỏ qua và lý do. Chạy lại bước 6 nếu có sửa.
8. Cập nhật ✅ trong `tasks/INDEX.md` và checklist của task. Khi mọi task của story xong → story `status: done` + ✅ trong epic.
9. Báo cáo: file đã đổi, lệnh kiểm tra đã chạy + kết quả, phát hiện review, rồi **hỏi** người dùng có commit không
   (đề xuất message Conventional Commits kèm ID). Không tự commit/push khi chưa được đồng ý.
