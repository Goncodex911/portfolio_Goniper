# STORY-E01-S12-1: Metadata theo ngôn ngữ + JSON-LD `Person`

> Story gốc: [E01-S12 · SEO & chia sẻ mạng xã hội](../docs/stories/E01/E01-S12-seo.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** chủ portfolio (Gon)
- **Tôi muốn:** mỗi trang có title/description đúng ngôn ngữ, link `hreflang` giữa `/en` ↔ `/vi`, và dữ liệu có cấu trúc `Person`
- **Để:** Google hiểu đúng tôi là ai và hiển thị đúng bản ngôn ngữ

## 2. Tiền điều kiện
- E01-S07 ✅ (`cvData.profile`: tên, headline, email, links GitHub/LinkedIn, avatar)
- Chưa có tên miền (deploy ở S14) → URL gốc lấy từ biến môi trường `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` (Vercel tự cấp) → `http://localhost:3000`. Không đọc/ghi file `.env*`

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given `/en`, `/vi`, `/en/quick`, `/vi/quick` · When xem `<head>` · Then `<title>` và `description` đúng ngôn ngữ, lấy từ `cvData` + từ điển (vd. "Nguyễn Lương Hiếu Thuận (Gon) — Full-stack & Mobile Developer"; trang Quick View thêm hậu tố "Quick view"/"Xem nhanh"); không còn "Create Next App"
- **AC2:** Given cùng các trang · When xem `<head>` · Then có `metadataBase` đúng URL gốc, `link rel="canonical"` và `alternates.languages` (`en`, `vi`, `x-default` → `/en`) trỏ đúng trang tương ứng
- **AC3:** Given trang Quick View · When xem HTML · Then có `<script type="application/ld+json">` kiểu `Person` (name, alternateName, jobTitle, url, email, image, sameAs GitHub/LinkedIn, address Đà Nẵng) — **không** có số điện thoại/ngày sinh; JSON được escape an toàn (`<` → `<`)
- **AC4:** Given `pnpm build` · When build · Then các trang vẫn tĩnh

## 4. Phạm vi kỹ thuật
- **Đọc trước:** `node_modules/next/dist/docs/app/api-reference/functions/generate-metadata.md`, `.../guides/json-ld.md` (nếu có)
- **Logic thuần có test (Vitest):** `packages/shared/src/format` hoặc `apps/web/lib/site.ts` — `siteUrl(env)` (thứ tự ưu tiên, thêm `https://` cho biến Vercel, bỏ `/` cuối) và `personJsonLd(profile, locale, url)` (không chứa phone/DOB)
- **Sửa:** `apps/web/app/[lang]/layout.tsx` (`generateMetadata` thay `metadata` tĩnh), `apps/web/app/[lang]/quick/page.tsx` (`generateMetadata` + chèn JSON-LD); từ điển nếu cần mô tả trang
- **Ngoài phạm vi:** ảnh OG, sitemap, robots, favicon (task 2); Google Search Console; domain riêng

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Unit test `siteUrl` (3 nguồn + bỏ `/` cuối) và `personJsonLd` (đủ trường, không có phone)
- [x] Kiểm tra tay: `curl` `<head>` của 4 trang (title, description, canonical, hreflang, JSON-LD)
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
