# STORY-E01-S14-2: Deploy Vercel từ `main` + README có link

> Story gốc: [E01-S14 · Deploy Vercel & kiểm tra Lighthouse](../docs/stories/E01/E01-S14-deploy-vercel.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** mở portfolio qua một đường link công khai
- **Để:** xem hồ sơ ở bất kỳ đâu, kể cả trên điện thoại

## 2. Tiền điều kiện
- STORY-E01-S14-1 ✅
- **Người dùng làm (Claude không có quyền tài khoản):** đăng nhập Vercel bằng GitHub, import repo `portfolio_Goniper` (gói Hobby, miễn phí)
- `main` có ruleset bắt buộc PR + check `ci` xanh

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given project Vercel · When cấu hình · Then Root Directory = `apps/web`, Framework = Next.js, Production Branch = `main`, không cần biến môi trường bí mật nào (chỉ tùy chọn `NEXT_PUBLIC_SITE_URL` khi có domain riêng); Claude ghi hướng dẫn từng bước cho người dùng
- **AC2:** Given PR `develop` → `main` đã CI xanh · When người dùng xác nhận và merge · Then Vercel tự deploy production; `/` chuyển về `/en`, `/en/quick`, `/en/cv.pdf`, `/sitemap.xml` hoạt động trên domain `*.vercel.app`; sitemap/canonical dùng đúng domain đó
- **AC3:** Given URL production · When chạy Lighthouse (PageSpeed Insights hoặc `pnpm dlx lighthouse`) cho `/en/quick` · Then 4 hạng mục ≥ 90; ghi điểm vào task
- **AC4:** Given `README.md` (hiện chỉ có 2 dòng) · When cập nhật · Then có: link live + link tải CV, mô tả ngắn, ảnh OG/screenshot, stack, cấu trúc monorepo, lệnh chạy dev/test, badge CI; `apps/web/README.md` mặc định của create-next-app được xóa hoặc thay bằng vài dòng trỏ về README gốc
- **AC5:** Given link production · When xong · Then nhắc người dùng thêm link vào GitHub profile (repo About + profile README) — việc người dùng tự làm

## 4. Phạm vi kỹ thuật
- **Sửa:** `README.md`, `apps/web/README.md`; `docs/stories/E01/E01-S14-deploy-vercel.md` + epic (✅), `PLAN.md` (đánh dấu giai đoạn E01 xong)
- **Không thêm:** `vercel.json` (Vercel tự nhận Next.js trong monorepo pnpm/Turborepo), dịch vụ trả phí
- **Ngoài phạm vi:** domain riêng, Vercel Analytics/Speed Insights, preview deploy cho `develop` (mặc định Vercel đã có), Lighthouse CI

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Kiểm tra trên URL production bằng `curl` (redirect, status, content-type PDF, sitemap domain)
- [x] Điểm Lighthouse production ≥ 90 × 4
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`; story E01-S14 ✅ trong epic

## 6. Kết quả (16/12/2026)
- Production: https://portfolio-goniper.vercel.app (Vercel Hobby, root `apps/web`, deploy từ `main` sau PR #7 `22cba55`).
- `curl`: `/` → 307 `/en` (Accept-Language `vi` → `/vi`); `/en`, `/vi`, `/[lang]/quick` 200; `/en/cv.pdf`, `/vi/cv.pdf` 200 `application/pdf`, tên file đúng, `X-Vercel-Cache: HIT`; `/fr`, `/fr/cv.pdf` 404; sitemap, robots, canonical, JSON-LD, `og:image` đều dùng `https://portfolio-goniper.vercel.app`; không có `localhost`, không có số điện thoại.
- Lighthouse 12 mobile trên production:

| Trang | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| `/en` | 98 | 100 | 100 | 100 |
| `/en/quick` | 97 | 100 | 100 | 100 |
| `/vi/quick` | 97 | 100 | 100 | 100 |

- AC5 (link trên GitHub profile): người dùng tự thêm.
