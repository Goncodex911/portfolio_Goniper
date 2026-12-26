# STORY-E02-S03-1: Data layer `getCv()` đọc DB, fallback seed

> Story gốc: [E02-S03 · Lớp truy cập dữ liệu + ISR](../docs/stories/E02/E02-S03-data-layer-isr.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** Quick View, trang chủ, CV PDF hiện dữ liệu từ DB nhưng vẫn tải tĩnh và nhanh
- **Để:** nội dung sửa trong CMS (S05) hiện ra mà trang không bao giờ hỏng khi DB lỗi

## 2. Tiền điều kiện
- E02-S02 ✅ (production đã có dữ liệu, có `fromRows` + `database.types.ts`)
- PR `feat/supabase-schema` đã vào `develop` (hoặc tách nhánh mới từ nó)
- Người dùng thêm vào Vercel (Production + Preview): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (khóa công khai; lấy ở Dashboard → Project Settings → API Keys). Local: `apps/web/.env.local` do người dùng tự tạo, Claude không đọc.

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given DB có dữ liệu · When build/visit `/en/quick`, `/vi`, `/en/cv.pdf`, OG image · Then mọi chỗ đang dùng `cvData` lấy dữ liệu qua một hàm `getCv()` duy nhất (`"use cache"` + `cacheTag("cv")`); trang vẫn prerender tĩnh (build log ký hiệu ○/◐, không thành ƒ)
- **AC2:** Given dữ liệu đọc từ DB · When nhận về · Then được `cv.parse` (Zod) trước khi dùng
- **AC3:** Given thiếu env, DB lỗi/timeout, hoặc dữ liệu không qua Zod · When `getCv()` chạy (lúc build hay revalidate) · Then trả `cvData` từ seed và log cảnh báo; build không fail. Có unit test cho cả 3 trường hợp
- **AC4:** CI (không có env Supabase) vẫn build + e2e xanh bằng seed

## 4. Phạm vi kỹ thuật
- **Tạo:** `apps/web/lib/cv.ts` (`getCv`, phần thuần `loadCv(fetchRows)` để test), `apps/web/lib/cv.test.ts`
- **Sửa:** `app/[lang]/layout.tsx`, `page.tsx`, `quick/page.tsx`, `opengraph-image.tsx`, `cv.pdf/route.ts`, `lib/cv-pdf.tsx`, các `components/quick/*-section.tsx` (nhận `cv` qua props thay vì import `cvData`); `turbo.json` `build.env` thêm 2 biến Supabase; `packages/shared/package.json` export `./db`. Đọc bằng `fetch` tới PostgREST (không thêm `@supabase/supabase-js`; S04 sẽ thêm `@supabase/ssr` khi cần auth)
- **Package liên quan:** `packages/shared` (`fromRows`, `cv`, `cvData`, `contentTables`)
- **Ngoài phạm vi:** endpoint revalidate (S03-2), auth/CMS (S04–S05), mobile

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Unit test `loadCv`: dữ liệu DB hợp lệ → dùng DB; fetch ném lỗi → seed; dữ liệu sai schema → seed
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass; `pnpm test:e2e` pass
- [x] Build local có env: trang đọc từ DB (kiểm bằng một giá trị khác seed trên DB local)
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`

## 6. Kết quả (26/12/2026)
- Build không env (như CI): log "CV: using seed data", mọi trang vẫn ○/● tĩnh; `pnpm test:e2e` 10/10.
- Build trỏ DB local đã đổi `nickname`: HTML tĩnh của `/en`, `/vi`, `/en/quick` có giá trị từ DB.
- Unit test `loadCv`: DB hợp lệ → dùng DB; lỗi đọc → seed; sai schema → seed.
- Đọc bằng `fetch` tới PostgREST (timeout 5 s/bảng), không thêm `@supabase/supabase-js`. `cacheLife("hours")` để bản build rơi về seed tự hồi phục.
- `alt` của ảnh OG vẫn lấy từ seed (export tĩnh), có ghi chú `shortcut:`.
- Review: không có phát hiện. Còn lại phía người dùng: thêm 2 env Supabase trên Vercel.
