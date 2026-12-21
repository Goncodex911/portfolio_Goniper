# STORY-E02-S02-2: `pnpm db:types` + nạp seed lên production

> Story gốc: [E02-S02 · Script seed DB & sinh types](../docs/stories/E02/E02-S02-seed-db-gen-types.md) · Trạng thái: todo

## 1. Mô tả (User Story)
- **Là:** lập trình viên (Gon)
- **Tôi muốn:** types TypeScript sinh từ DB, và DB production có dữ liệu CV
- **Để:** S03 đọc DB có kiểu chặt, và trang công khai có dữ liệu thật để đọc

## 2. Tiền điều kiện
- STORY-E02-S02-1 ✅; project đã link (`supabase link`, xong ở S01-2)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given DB local đã chạy migration · When `pnpm db:types` · Then sinh `packages/shared/src/db/database.types.ts` (đã format Prettier), có đủ 10 bảng; typecheck pass
- **AC2:** Given types sinh ra · When `toRows` trả về · Then kiểu khớp `Insert` của từng bảng (typecheck bắt lỗi khi cột đổi tên)
- **AC3:** Given người dùng xác nhận · When `pnpm db:seed:remote` · Then production có đủ dữ liệu; chạy lại lần 2 số dòng không đổi
- **AC4:** Given anon key · When đọc REST `/profile`, `/projects`… · Then số dòng khớp `cvData`; không có số điện thoại hay ngày sinh

## 4. Phạm vi kỹ thuật
- **Tạo:** `packages/shared/src/db/database.types.ts` (sinh ra, có commit)
- **Sửa:** `package.json` (`db:types`), `packages/shared/src/db/index.ts` (gắn kiểu), `CLAUDE.md`
- **Ngoài phạm vi:** CI kiểm tra types có bị lệch so với migration không (đề xuất sau nếu cần), web đọc DB (S03)

## 5. Kiểm thử & Định nghĩa hoàn thành
- [ ] Typecheck dùng types sinh ra; kết quả AC3–AC4 ghi vào task
- [ ] `pnpm lint && pnpm typecheck && pnpm test` pass
- [ ] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [ ] Cập nhật trạng thái trong `tasks/INDEX.md`; story E02-S02 ✅ trong epic
