# STORY-E01-S14-1: Sẵn sàng production — biến môi trường build + Lighthouse ≥ 90 trên máy

> Story gốc: [E01-S14 · Deploy Vercel & kiểm tra Lighthouse](../docs/stories/E01/E01-S14-deploy-vercel.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** trang tải nhanh, dễ dùng với bàn phím/screen reader, link chia sẻ đúng domain
- **Để:** ấn tượng đầu tiên tốt và Google/LinkedIn hiển thị đúng

## 2. Tiền điều kiện
- E01-S11, E01-S12, E01-S13 ✅ (develop `643fceb`)
- `siteUrl()` đọc `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL`, nhưng Turborepo strict mode đang **chặn** hai biến này ở bước `build` → trên Vercel metadata/sitemap/JSON-LD sẽ trỏ về `localhost`

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given `turbo.json` · When build với `VERCEL_PROJECT_PRODUCTION_URL=example.vercel.app` · Then `sitemap.xml`, `og:url`, canonical và JSON-LD trong `.next` dùng `https://example.vercel.app`; đổi giá trị biến thì Turborepo **không** dùng lại cache build cũ
- **AC2:** Given `next start` bản build production · When chạy Lighthouse (mobile, mặc định) cho `/en`, `/en/quick`, `/vi/quick` · Then cả 4 hạng mục Performance, Accessibility, Best Practices, SEO ≥ 90; ghi điểm vào task
- **AC3:** Given Lighthouse báo lỗi dưới 90 · When sửa · Then chỉ sửa đúng nguyên nhân (ảnh, contrast, tên nút…), không thêm dependency; chạy lại đạt AC2
- **AC4:** ~~timeout riêng cho bước cài Chromium~~ — **bỏ (16/12/2026):** lần chạy "treo" thực ra mất 763 s rồi vẫn thành công; timeout 8 phút sẽ biến một lần chạy chậm thành lần chạy lỗi. Giữ `timeout-minutes: 20` của job.

## 4. Phạm vi kỹ thuật
- **Sửa:** `turbo.json` (`build.env`: `NEXT_PUBLIC_SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`); `.github/workflows/ci.yml` (timeout bước cài Chromium); các file UI mà Lighthouse chỉ ra (nếu có)
- **Công cụ:** Lighthouse chạy một lần bằng `pnpm dlx lighthouse` (không thêm vào `package.json`), report lưu ở scratchpad, không commit
- **Ngoài phạm vi:** tạo project Vercel, domain riêng, Lighthouse CI tự động trên mỗi PR, Vercel Analytics

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Kiểm tra AC1 bằng build có biến môi trường + grep `.next`
- [x] Bảng điểm Lighthouse 3 trang × 4 hạng mục ≥ 90
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass, `pnpm test:e2e` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`

## 6. Kết quả (16/12/2026)
Lighthouse 12, mobile, `next start` trên máy (build với `VERCEL_PROJECT_PRODUCTION_URL=example.vercel.app`):

| Trang | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| `/en` | 96 | 100 | 100 | 100 |
| `/en/quick` | 94 | 100 | 100 | 100 |
| `/vi/quick` | 93 | 100 | 100 | 100 |

Không cần sửa UI. Chỉ số yếu nhất: LCP 2,7–3,1 s (mobile giả lập). AC1 kiểm tra bằng grep `.next`: sitemap, canonical, JSON-LD, `og:image` đều dùng domain từ biến môi trường.
