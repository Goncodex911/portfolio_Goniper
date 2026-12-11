# STORY-E01-S05-2: Định tuyến theo ngôn ngữ `/en`, `/vi`

> Story gốc: [E01-S05 · Đa ngôn ngữ VI/EN](../docs/stories/E01/E01-S05-i18n.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** URL có tiền tố ngôn ngữ và trang tự chọn ngôn ngữ phù hợp khi tôi vào lần đầu
- **Để:** chia sẻ đúng link theo ngôn ngữ và đọc được ngay

## 2. Tiền điều kiện
- STORY-E01-S05-1 ✅ (`isLocale`, `defaultLocale`, `getDictionary`)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given URL không có tiền tố (vd. `/`) · When truy cập · Then chuyển hướng sang `/<locale>` theo thứ tự: cookie `NEXT_LOCALE` hợp lệ → `Accept-Language` bắt đầu bằng `vi` → `en`
- **AC2:** Given `/en` hoặc `/vi` · When truy cập · Then trang render đúng ngôn ngữ và `<html lang>` khớp
- **AC3:** Given tiền tố không hỗ trợ (vd. `/fr`) · When truy cập · Then trả trang 404
- **AC4:** Given `pnpm build` · When build · Then `/en` và `/vi` được render tĩnh (generateStaticParams)
- **AC5:** Given file tĩnh và tài nguyên (`/_next/*`, `/images/*`, `favicon.ico`) · When truy cập · Then proxy không chuyển hướng

## 4. Phạm vi kỹ thuật
- **Tạo:** `apps/web/proxy.ts` (Next 16: `middleware` đã đổi tên thành `proxy`)
- **Di chuyển/sửa:** `apps/web/app/layout.tsx` + `page.tsx` → `apps/web/app/[lang]/layout.tsx` + `page.tsx`; `generateStaticParams`, `notFound()` khi `!isLocale(lang)`, `<html lang={lang}>`; trang tạm hiển thị một chuỗi từ từ điển để kiểm tra (nội dung thật ở S06/S07)
- **Sửa:** `apps/web/package.json` (thêm `@portfolio/shared`), `apps/web/next.config.ts` (`transpilePackages` nếu cần cho package TS trong workspace)
- **Logic thuần có test:** hàm chọn ngôn ngữ (cookie → Accept-Language → mặc định) tách khỏi proxy để test bằng Vitest
- **Đọc trước:** `node_modules/next/dist/docs/app/guides/internationalization.md`, `.../file-conventions/proxy.md`, lưu ý `cacheComponents: true` khi dùng `params`
- **Ngoài phạm vi:** nút đổi ngôn ngữ (task 3), nội dung Quick View

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Unit test hàm chọn ngôn ngữ (cookie hợp lệ / không hợp lệ, Accept-Language vi / khác, mặc định)
- [x] Kiểm tra tay bằng dev server: `/` → `/en`; `Accept-Language: vi` → `/vi`; `/fr` → 404
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
