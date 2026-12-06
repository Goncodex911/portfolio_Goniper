---
name: add-content
description: Thêm hoặc cập nhật nội dung CV (dự án, kinh nghiệm, học vấn, kỹ năng, ngoại ngữ, chứng chỉ, giải thưởng, thông tin cá nhân) vào portfolio. Dùng khi người dùng gửi thông tin CV mới hoặc muốn sửa nội dung hiển thị.
---

# Thêm / cập nhật nội dung CV

1. Xác định loại nội dung: Profile, Education, Experience, Project, Skill, Language, Certificate, Award.
2. Đọc schema tương ứng trong `packages/shared` (Zod). Nếu thiếu trường cần thiết, đề xuất sửa schema trước khi thêm dữ liệu.
3. Thêm dữ liệu vào seed data trong `packages/shared/src/seed/`, **cả bản `vi` và `en`**. Nếu người dùng chỉ đưa một ngôn ngữ, tự dịch bản còn lại và báo để họ duyệt.
4. Với **Project**, bắt buộc có: bài toán, vai trò, công nghệ, kết quả (ưu tiên số liệu), link GitHub/demo, vùng trên bản đồ (`fullstack` | `mobile` | `ai`). Hỏi lại người dùng nếu thiếu kết quả hoặc vai trò — đừng tự bịa.
5. Ảnh: chuyển sang `.webp`, đặt vào thư mục asset của web, chiều rộng tối đa 1600px.
6. Không đưa SĐT hoặc thông tin nhạy cảm lên trang công khai trừ khi người dùng xác nhận.
7. Chạy `pnpm typecheck && pnpm test` để xác nhận dữ liệu hợp lệ với schema.
8. Tóm tắt những gì đã thêm/sửa.
