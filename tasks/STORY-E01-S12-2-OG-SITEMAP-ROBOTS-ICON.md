# STORY-E01-S12-2: Ảnh Open Graph, sitemap, robots, favicon

> Story gốc: [E01-S12 · SEO & chia sẻ mạng xã hội](../docs/stories/E01/E01-S12-seo.md) · Trạng thái: todo

## 1. Mô tả (User Story)
- **Là:** chủ portfolio (Gon)
- **Tôi muốn:** link chia sẻ lên LinkedIn/Facebook/Zalo có ảnh xem trước đẹp, Google đọc được sitemap/robots, và tab trình duyệt có icon riêng
- **Để:** trông chuyên nghiệp khi gửi link cho nhà tuyển dụng

## 2. Tiền điều kiện
- STORY-E01-S12-1 ✅ (`metadataBase`, `siteUrl`)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given `/en` hoặc `/vi` (và trang con) · When xem `<head>` · Then có `og:image` 1200×630 (+ `twitter:image`, `og:image:alt`) theo ngôn ngữ: tên, headline, 3 vai trò, trên nền màu của site; chữ tiếng Việt có dấu hiển thị đúng (tải font hỗ trợ tiếng Việt nếu font mặc định của `next/og` thiếu dấu)
- **AC2:** Given `GET /sitemap.xml` · When đọc · Then liệt kê `/en`, `/vi`, `/en/quick`, `/vi/quick` với URL tuyệt đối và `alternates` hreflang
- **AC3:** Given `GET /robots.txt` · When đọc · Then cho phép mọi trang, chặn `/admin` và `/api` (dự phòng E02/E05), trỏ tới sitemap
- **AC4:** Given tab trình duyệt · When mở site · Then favicon/icon riêng (thay favicon mặc định của Next) và `apple-icon`; xóa các file SVG mẫu không dùng trong `public/` (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`) sau khi grep xác nhận không còn tham chiếu
- **AC5:** Given `pnpm build` · When build · Then ảnh OG, sitemap, robots, icon được tạo tĩnh lúc build

## 4. Phạm vi kỹ thuật
- **Đọc trước:** docs `metadata/opengraph-image.md`, `metadata/sitemap.md`, `metadata/robots.md`, `metadata/app-icons.md`, `functions/image-response.md` trong `node_modules/next/dist/docs/app/api-reference/`
- **Tạo:** `apps/web/app/[lang]/opengraph-image.tsx` (`ImageResponse` từ `next/og`, `generateStaticParams` theo locale), `apps/web/app/sitemap.ts`, `apps/web/app/robots.ts`, `apps/web/app/icon.tsx` + `apple-icon.tsx` (chữ "G" trên nền màu) — hoặc file tĩnh nếu gọn hơn
- **Xóa:** `apps/web/app/favicon.ico` mặc định (nếu thay bằng `icon`), SVG mẫu không dùng trong `apps/web/public/`
- **Ngoài phạm vi:** ảnh OG riêng cho từng dự án, Google Search Console, `manifest.webmanifest`/PWA

## 5. Kiểm thử & Định nghĩa hoàn thành
- [ ] Không có logic mới không tầm thường (dùng `siteUrl` đã test ở task 1) → không cần unit test mới
- [ ] Kiểm tra tay: tải ảnh OG `/en/opengraph-image`, `/vi/...` (xem bằng mắt, dấu tiếng Việt đúng); `curl /sitemap.xml`, `/robots.txt`; icon hiện trên tab
- [ ] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [ ] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [ ] Cập nhật trạng thái trong `tasks/INDEX.md`; story E01-S12 ✅ trong epic
