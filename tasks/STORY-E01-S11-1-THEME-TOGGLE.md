# STORY-E01-S11-1: Dark/light theo hệ thống + nút đổi, không nhấp nháy

> Story gốc: [E01-S11 · Nút tải CV & dark/light mode](../docs/stories/E01/E01-S11-tai-cv-theme.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** trang theo chế độ sáng/tối của máy tôi và có nút đổi
- **Để:** đọc thoải mái, không bị chói hay nháy màu khi mở trang

## 2. Tiền điều kiện
- E01-S07 ✅. `globals.css` đã có biến màu cho `:root` và `.dark`, Tailwind dùng `@custom-variant dark (&:is(.dark *))`.
- Chưa có cơ chế bật class `dark` nào.

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given chưa chọn theme và máy đang ở dark mode · When mở bất kỳ trang nào · Then `<html>` có class `dark` ngay trong lần vẽ đầu tiên (script nhỏ chặn trong `<head>`, chạy trước khi vẽ) — không nháy sáng → tối
- **AC2:** Given đang xem · When bấm nút đổi theme (góc trên phải, cạnh nút ngôn ngữ) · Then đổi sáng ↔ tối, lựa chọn lưu trong `localStorage` và giữ nguyên khi tải lại/đổi ngôn ngữ
- **AC3:** Given nút đổi theme · When dùng bàn phím/screen reader · Then focus được, có tên dễ hiểu theo ngôn ngữ (`aria-label` từ dictionary EN/VI), trạng thái đọc được (`aria-pressed`)
- **AC4:** Given đã chọn theme · When hệ thống đổi theme · Then giữ lựa chọn của người dùng (lựa chọn tay thắng hệ thống)

## 4. Phạm vi kỹ thuật
- **Tạo:** `apps/web/components/theme-toggle.tsx` (client, icon `Sun`/`Moon` của lucide, `Button` shadcn)
- **Sửa:** `apps/web/app/[lang]/layout.tsx` (script chặn trong `<head>`, `suppressHydrationWarning` trên `<html>`, đặt nút cạnh `LanguageSwitcher`); `packages/shared/src/i18n/index.ts` (key `theme.toggle` EN/VI); `apps/web/e2e/quick-view.spec.ts` hoặc spec mới (E2E: `colorScheme: "dark"` → `html.dark`; bấm nút → đổi và còn sau reload)
- **Không thêm dependency** (`next-themes`): script vài dòng đủ dùng
- **Ngoài phạm vi:** chọn "theo hệ thống" thứ ba (chỉ 2 trạng thái + mặc định hệ thống), đổi bảng màu, theme cho 3D world

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] E2E cho AC1, AC2 (Playwright `colorScheme`)
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass, `pnpm test:e2e` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
