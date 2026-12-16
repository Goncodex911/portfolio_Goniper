# STORY-E01-S11-2: CV PDF tạo từ `cvData` (EN/VI) + nút "Tải CV" luôn hiển thị

> Story gốc: [E01-S11 · Nút tải CV & dark/light mode](../docs/stories/E01/E01-S11-tai-cv-theme.md) · Trạng thái: todo

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** bấm "Tải CV" ở bất kỳ trang nào và nhận file PDF đúng ngôn ngữ đang xem
- **Để:** lưu hồ sơ vào hệ thống tuyển dụng (ATS)

## 2. Tiền điều kiện
- E01-S07 ✅ (`cvData`, `formatPeriod`, `byNewest`, `groupSkills` trong `packages/shared`)
- Quyết định 16/12/2026: PDF tạo từ `cvData`, **không** có số điện thoại/ngày sinh, không dùng `CVProfile_HieuThuan.pdf`
- **Đã duyệt (16/12/2026):** font nhúng có dấu tiếng Việt theo giấy phép **OFL** (đề xuất Be Vietnam Pro), ghi nguồn vào `CREDITS.md` + dòng ADR (quy tắc 7 hiện chỉ ghi CC0/MIT)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given trang bất kỳ (`/en`, `/vi`, `/[lang]/quick`) · When nhìn góc trên phải · Then có nút "Download CV" / "Tải CV" luôn hiển thị (cả mobile 360px), trỏ tới `/<lang>/cv.pdf` với thuộc tính `download`
- **AC2:** Given `GET /en/cv.pdf` và `/vi/cv.pdf` · When tải về · Then `Content-Type: application/pdf`, tên file dạng `Nguyen-Luong-Hieu-Thuan-CV-EN.pdf`, file được tạo **lúc build** (route tĩnh, không chạy mỗi request); `/fr/cv.pdf` → 404
- **AC3:** Given file PDF · When mở · Then có: tên, headline, vị trí, email, GitHub/LinkedIn, giới thiệu, kinh nghiệm, dự án, kỹ năng (4 nhóm), học vấn, chứng chỉ/giải thưởng, ngoại ngữ — chữ chọn/copy được (ATS đọc được), dấu tiếng Việt đúng; **không** có số điện thoại/ngày sinh
- **AC4:** Given bundle client · When grep `.next/static` · Then không có code tạo PDF (thư viện PDF chỉ chạy phía server/build)

## 4. Phạm vi kỹ thuật
- **Tạo:** `apps/web/app/[lang]/cv.pdf/route.tsx` (GET + `generateStaticParams`, đọc docs route handler/caching của Next 16 trước); `apps/web/lib/cv-pdf.tsx` (layout PDF từ `cvData`, tái dùng `formatPeriod`/`byNewest`/`groupSkills`); file font trong `apps/web/assets/fonts/`; `CREDITS.md`
- **Sửa:** `apps/web/app/[lang]/layout.tsx` (nút Tải CV cạnh nút ngôn ngữ/theme); `packages/shared/src/i18n` nếu thiếu key; `docs/architecture.md` (ADR: thư viện PDF + font OFL); E2E: request `/en/cv.pdf` → 200 + PDF header `%PDF`, `/fr/cv.pdf` → 404
- **Thư viện đề xuất:** `@react-pdf/renderer` (MIT, JSX, chạy server-only) — 1 dependency, chỉ ở build
- **Ngoài phạm vi:** ảnh đại diện trong PDF, nhiều mẫu CV, chỉnh nội dung CV, sửa lỗi Turborepo env `VERCEL_PROJECT_PRODUCTION_URL` (S14)

## 5. Kiểm thử & Định nghĩa hoàn thành
- [ ] Test: không có số điện thoại/ngày sinh trong text PDF; E2E tải `/en/cv.pdf`, `/vi/cv.pdf`, 404 cho `/fr/cv.pdf`
- [ ] Xem PDF bằng mắt (EN + VI) — dấu tiếng Việt, xuống trang
- [ ] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass, `pnpm test:e2e` pass
- [ ] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [ ] Cập nhật trạng thái trong `tasks/INDEX.md`; story E01-S11 ✅ trong epic
