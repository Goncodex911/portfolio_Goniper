# STORY-E01-S08-1: Quick View — Timeline Học vấn & Kinh nghiệm

> Story gốc: [E01-S08 · Quick View: Học vấn & Kinh nghiệm](../docs/stories/E01/E01-S08-qv-hoc-van-kinh-nghiem.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** xem timeline học vấn và kinh nghiệm, mới nhất ở trên
- **Để:** đánh giá quá trình phát triển

## 2. Tiền điều kiện
- E01-S04 ✅ (`cvData.education`, `cvData.experience`: `start`/`end` dạng `YYYY-MM`, `end: null` = hiện tại; `summary`, `highlights`, `tech`)
- E01-S07 ✅ (trang `/[lang]/quick`, mẫu Server Component trong `apps/web/components/quick/`)
- ⚠️ Dữ liệu: `highlights` của FPT Software và Braly đang **rỗng** → hiển thị `summary`; bullet chỉ hiện khi có highlight. Chủ portfolio bổ sung sau qua `/add-content` (không tự bịa thành tựu)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given nhiều mục có thời gian khác nhau · When hiển thị · Then sắp xếp **mới nhất trước**: mục đang diễn ra (`end: null`) lên đầu, sau đó theo `end` rồi `start` giảm dần
- **AC2:** Given một mục · When hiển thị · Then có khoảng thời gian theo ngôn ngữ (vd. `Nov 2025 – Jun 2026`, `11/2025 – 06/2026`, mục đang diễn ra ghi `Present`/`Hiện tại`)
- **AC3:** Given mục kinh nghiệm · When hiển thị · Then có công ty (link nếu có `url`), vai trò, loại (thực tập…), nơi làm, `summary`, **thành tựu dạng bullet** (`<ul>`, ẩn nếu rỗng) và **công nghệ dạng badge**
- **AC4:** Given mục học vấn · When hiển thị · Then có trường (link nếu có `url`), bằng + ngành, nơi học, thời gian
- **AC5:** Given `pnpm build` · When build · Then `/en/quick`, `/vi/quick` vẫn tĩnh; chunk client không chứa dữ liệu CV/zod; mỗi mục có tiêu đề `h2` từ từ điển (`sections.education`, `sections.experience`)

## 4. Phạm vi kỹ thuật
- **Logic thuần có test (Vitest) — tạo:** `packages/shared/src/format/index.ts` (hoặc trong `i18n`): `byNewest(a, b)` để `sort` theo AC1; `formatPeriod(start, end, locale)` dùng `Intl.DateTimeFormat` + `getDictionary(locale).time.present`. Export qua `@portfolio/shared` (và subpath nếu client cần)
- **Tạo:** `apps/web/components/quick/timeline-section.tsx` — Server Component render cả hai mục (hoặc tách `education-section`/`experience-section` nếu gọn hơn), dùng `Badge` shadcn có sẵn
- **Sửa:** `apps/web/app/[lang]/quick/page.tsx` — thêm section dưới `ProfileSection`
- **Sửa nếu cần:** từ điển (nhãn loại kinh nghiệm: `internship` → "Internship"/"Thực tập", …) — giữ `vi: Dictionary`
- **Ngoài phạm vi:** Dự án (S09), Kỹ năng/Ngoại ngữ/Chứng chỉ/Giải (S10), thêm highlight vào seed, hiệu ứng timeline

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Unit test `byNewest` (đang diễn ra lên đầu, cùng `end` thì so `start`) và `formatPeriod` (EN, VI, `end: null`)
- [ ] Kiểm tra tay (HTML đã xong; xem 360px trên DevTools chờ người dùng): HTML `/en/quick`, `/vi/quick` đúng thứ tự (Braly và FPT Software theo AC1), đúng ngày, badge công nghệ; xem 360px không cuộn ngang
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
