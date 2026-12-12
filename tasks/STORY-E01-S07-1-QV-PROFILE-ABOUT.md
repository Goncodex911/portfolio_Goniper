# STORY-E01-S07-1: Quick View — Hồ sơ & About me

> Story gốc: [E01-S07 · Quick View: Hồ sơ & About me](../docs/stories/E01/E01-S07-qv-ho-so-about.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** mở `/<lang>/quick` là thấy ngay ảnh, tên, vị trí, liên hệ và đoạn giới thiệu
- **Để:** nắm thông tin cốt lõi trong vài giây

## 2. Tiền điều kiện
- E01-S04 ✅ (`cvData.profile`: `fullName`, `nickname`, `headline`, `roles`, `location`, `email`, `links.github`, `links.linkedin`, `avatar`, `about`)
- E01-S06 ✅ (trang tạm `apps/web/app/[lang]/quick/page.tsx`, ảnh `public/images/avatar.webp` 800×800)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given vào `/en/quick` hoặc `/vi/quick` · When trang hiển thị · Then header có avatar (có `alt`), tên, vai trò/headline, nơi ở, và 3 liên hệ **bấm được**: email (`mailto:`), GitHub, LinkedIn (mở tab mới, `rel="noopener noreferrer"`) — tất cả lấy từ `cvData`, không hard-code
- **AC2:** Given cùng trang · When cuộn xuống · Then có mục "About me"/"Giới thiệu" (tiêu đề `h2` từ từ điển) với đoạn `about` đúng ngôn ngữ
- **AC3:** Given màn hình rộng 360px · When xem · Then không cuộn ngang, chữ/ảnh không tràn; từ `sm` trở lên avatar nằm cạnh thông tin
- **AC4:** Given `pnpm build` · When build · Then `/en/quick`, `/vi/quick` vẫn tĩnh, chunk client không chứa dữ liệu CV/zod/Three.js; không lộ số điện thoại/ngày sinh

## 4. Phạm vi kỹ thuật
- **Tạo:** `apps/web/components/quick/profile-section.tsx` — Server Component nhận `lang`, đọc `cvData.profile`; dùng `next/image` cho avatar, icon `Mail`/`MapPin` của `lucide-react` (lucide không còn icon GitHub/LinkedIn → dùng nhãn chữ), `buttonVariants`/`Badge` shadcn có sẵn. Đặt trong `components/` để thế giới 3D (E03) dùng lại làm panel
- **Sửa:** `apps/web/app/[lang]/quick/page.tsx` — thay trang tạm bằng layout Quick View (cột giữa, `max-w-3xl`) chứa `ProfileSection`; giữ link quay lại màn hình chọn chế độ
- **Sửa nếu cần:** từ điển `packages/shared/src/i18n` (vd. nhãn trợ năng cho link liên hệ)
- **Package/route liên quan:** `apps/web` (`/[lang]/quick`), `packages/shared`
- **Ngoài phạm vi:** các mục Học vấn/Kinh nghiệm/Dự án/Kỹ năng… (S08–S10), nút Tải CV & dark mode (S11), metadata/SEO (S12), thanh điều hướng mục

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Không có logic mới không tầm thường (chỉ hiển thị) → không thêm unit test; test schema/i18n hiện có vẫn pass
- [ ] Kiểm tra tay (HTML đã xong; xem 360px trên DevTools chờ người dùng): HTML `/en/quick`, `/vi/quick` có đủ trường + link đúng; xem ở 360px (DevTools) không cuộn ngang
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
