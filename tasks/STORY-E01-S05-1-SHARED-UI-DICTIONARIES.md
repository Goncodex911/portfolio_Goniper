# STORY-E01-S05-1: Từ điển chuỗi giao diện EN/VI trong packages/shared

> Story gốc: [E01-S05 · Đa ngôn ngữ VI/EN](../docs/stories/E01/E01-S05-i18n.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** lập trình viên (Gon)
- **Tôi muốn:** chuỗi giao diện (nút, tiêu đề mục, nhãn) nằm trong `packages/shared` theo từng ngôn ngữ
- **Để:** web và app mobile (E06) dùng chung một bộ chuỗi, không lệch nhau

## 2. Tiền điều kiện
- E01-S03 ✅ (`packages/shared` đã có `locales`, `Locale`)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given từ điển `en` là chuẩn · When thiếu hoặc thừa một khoá trong `vi` · Then `pnpm typecheck` báo lỗi (kiểu `vi` bắt buộc cùng cấu trúc với `en`)
- **AC2:** Given `getDictionary("vi")` · When gọi · Then trả về chuỗi tiếng Việt; `getDictionary("en")` trả tiếng Anh
- **AC3:** Given một chuỗi bất kỳ (vd. `"fr"`, `"EN"`) · When gọi `isLocale` · Then chỉ `"en"` và `"vi"` trả `true`
- **AC4:** Given ngôn ngữ mặc định · When đọc `defaultLocale` · Then là `"en"` (quyết định E00-S05)

## 4. Phạm vi kỹ thuật
- **Tạo:** `packages/shared/src/i18n/index.ts` — `defaultLocale`, `isLocale`, `getDictionary`, kiểu `Dictionary`; từ điển `en`/`vi` khởi đầu với chuỗi cho: tên ngôn ngữ, nút đổi ngôn ngữ, màn hình chọn chế độ (S06), tiêu đề 9 mục Quick View, "Tải CV", "Hiện tại / Present"
- **Tạo:** `packages/shared/src/i18n/i18n.test.ts`
- **Sửa:** `packages/shared/src/index.ts` (export i18n)
- **Package liên quan:** `packages/shared` (dùng lại `locales`, `Locale` trong `schema`)
- **Ngoài phạm vi:** routing `/en` `/vi` (task 2), nút đổi ngôn ngữ (task 3); nội dung CV đã song ngữ sẵn trong seed data

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Test: `isLocale`, `getDictionary`, hai từ điển có cùng tập khoá và không có chuỗi rỗng
- [x] `pnpm lint && pnpm typecheck && pnpm test` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
