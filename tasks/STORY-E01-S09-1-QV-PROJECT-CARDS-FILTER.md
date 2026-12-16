# STORY-E01-S09-1: Quick View — Card dự án & bộ lọc theo vùng

> Story gốc: [E01-S09 · Quick View: Dự án](../docs/stories/E01/E01-S09-qv-du-an.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** xem các dự án dạng card và lọc theo Fullstack / Mobile / AI
- **Để:** thấy nhanh năng lực phù hợp vị trí tôi tuyển

## 2. Tiền điều kiện
- E01-S04 ✅ (`cvData.projects`: 4 dự án, `zone` ∈ fullstack/mobile/ai, `tech`, `links.github`/`links.demo` tùy chọn)
- E01-S08 ✅ (trang `/[lang]/quick`, mẫu section trong `apps/web/components/quick/`)
- ⚠️ Dữ liệu: cả 4 dự án có `images: []` → card hiện **ảnh thay thế** (khối màu theo vùng + tên dự án, `aria-hidden`); khi có ảnh thì dùng `next/image` (`images[0]`). Ảnh thật chủ portfolio bổ sung sau qua `/add-content`

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given mục "Projects"/"Dự án" (`h2` từ từ điển) · When hiển thị · Then mỗi card có ảnh (hoặc ảnh thay thế), tên, `subtitle`, `summary`, badge vùng, badge công nghệ, và link GitHub/Demo **chỉ khi có** (mở tab mới, `rel="noopener noreferrer"`, báo "mở trong tab mới" cho trình đọc màn hình)
- **AC2:** Given bộ lọc "All · Fullstack · Mobile · AI" (Tabs shadcn có sẵn) · When chọn một vùng · Then chỉ còn card thuộc vùng đó; "All" hiện tất cả; dùng được bằng bàn phím (phím mũi tên/Tab)
- **AC3:** Given trang tải lần đầu / tắt JS · When xem HTML · Then tất cả card đã có sẵn trong HTML (render tĩnh, lọc là tăng cường phía client)
- **AC4:** Given `pnpm build` · When build · Then `/en/quick`, `/vi/quick` vẫn tĩnh; chunk client không chứa zod/Three.js (dữ liệu dự án truyền qua props là chấp nhận được, chỉ là nội dung công khai)

## 4. Phạm vi kỹ thuật
- **Logic thuần có test (Vitest):** `packages/shared/src/format/index.ts` — `filterByZone(projects, zone | "all")` (giữ thứ tự gốc). Export qua subpath client-safe (không kéo zod/seed vào client) — vd. thêm `"./format"` vào `exports` của `packages/shared/package.json`
- **Tạo:** `apps/web/components/quick/projects-section.tsx` — Server Component lấy `cvData.projects`, truyền xuống `apps/web/components/quick/project-grid.tsx` (`"use client"`: Tabs + lưới card dùng `Card`, `Badge`, `buttonVariants` có sẵn)
- **Sửa:** `apps/web/app/[lang]/quick/page.tsx` — thêm `ProjectsSection` (sau Kinh nghiệm, trước Học vấn); từ điển `packages/shared/src/i18n` — nhãn vùng (`all`, `fullstack`, `mobile`, `ai`), `sourceCode`, `liveDemo`
- **Ngoài phạm vi:** dialog chi tiết (task 2), ảnh dự án thật, sắp xếp/`featured`, thế giới 3D

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Unit test `filterByZone` ("all" giữ nguyên, lọc đúng vùng, vùng rỗng → mảng rỗng)
- [ ] Kiểm tra tay (HTML đã xong; lọc + 360px trên trình duyệt chờ người dùng): HTML có đủ 4 card ở cả hai ngôn ngữ; lọc trên trình duyệt (chờ người dùng thử); 360px không cuộn ngang
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
