# STORY-E01-S05-3: Nút đổi ngôn ngữ, nhớ lựa chọn

> Story gốc: [E01-S05 · Đa ngôn ngữ VI/EN](../docs/stories/E01/E01-S05-i18n.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** bấm một nút để đổi EN ↔ VI và lần sau vào lại vẫn đúng ngôn ngữ đã chọn
- **Để:** không phải chọn lại mỗi lần

## 2. Tiền điều kiện
- STORY-E01-S05-2 ✅ (routing `/[lang]`, proxy đọc cookie `NEXT_LOCALE`)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given đang ở `/en/<path>` · When bấm nút đổi ngôn ngữ · Then chuyển sang `/vi/<path>` (giữ nguyên phần đường dẫn còn lại)
- **AC2:** Given đã chọn `vi` · When đóng trình duyệt rồi mở lại `/` · Then được chuyển tới `/vi` (cookie `NEXT_LOCALE`, hạn 1 năm, `SameSite=Lax`)
- **AC3:** Given dùng bàn phím / trình đọc màn hình · When tab tới nút · Then focus thấy rõ, có nhãn dễ hiểu (vd. "Switch to Vietnamese") và `lang`/`hreflang` đúng
- **AC4:** Given mọi trang trong `app/[lang]` · When hiển thị · Then nút luôn có trong layout

## 4. Phạm vi kỹ thuật
- **Tạo:** `apps/web/components/language-switcher.tsx` (client component, dùng `usePathname`; link sang ngôn ngữ còn lại; ghi cookie khi bấm); dùng `Button` shadcn có sẵn nếu hợp
- **Sửa:** `apps/web/app/[lang]/layout.tsx` (đặt nút), từ điển trong `packages/shared/src/i18n` nếu cần thêm nhãn
- **Logic thuần có test:** hàm đổi tiền tố ngôn ngữ của một đường dẫn
- **Ngoài phạm vi:** header/thanh điều hướng đầy đủ (làm cùng Quick View), dark mode (S11)

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Unit test hàm đổi tiền tố (`/en` → `/vi`, `/en/quick` → `/vi/quick`, giữ query nếu có)
- [ ] Kiểm tra tay (chờ người dùng thử trên trình duyệt): bấm đổi ngôn ngữ, tải lại `/` vẫn đúng ngôn ngữ; điều hướng bằng bàn phím
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
