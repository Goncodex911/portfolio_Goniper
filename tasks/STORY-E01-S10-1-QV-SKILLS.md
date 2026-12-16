# STORY-E01-S10-1: Quick View — Kỹ năng theo nhóm

> Story gốc: [E01-S10 · Quick View: Kỹ năng, Ngoại ngữ, Chứng chỉ, Giải thưởng](../docs/stories/E01/E01-S10-qv-ky-nang-ngoai-ngu-cc-giai.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** xem kỹ năng chia theo Fullstack / Mobile / AI / Tools
- **Để:** đối chiếu nhanh với yêu cầu vị trí

## 2. Tiền điều kiện
- E01-S04 ✅ (`cvData.skills`: ~50 kỹ năng, `category` ∈ 10 loại của schema, `level` 1–5 **tùy chọn**, `projects` = id dự án chứng minh)
- E01-S09 ✅ (trang `/[lang]/quick` có mục Dự án)
- Chủ portfolio quyết định (12/12/2026): **không hiển thị mức độ kỹ năng** → bỏ AC3, `level` trong schema để nguyên, không render

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given 10 loại kỹ năng của schema · When gom nhóm · Then theo bảng: **Fullstack** ← `language`, `frontend`, `backend`, `database`, `integration`; **Mobile** ← `mobile`; **AI** ← `ai`; **Tools** ← `devops`, `tools`, `soft`; giữ thứ tự gốc trong nhóm, bỏ nhóm rỗng
- **AC2:** Given mục "Skills"/"Kỹ năng" (`h2`) · When hiển thị · Then mỗi nhóm có tiêu đề `h3` (nhãn vùng từ từ điển + "Tools"/"Công cụ") và danh sách kỹ năng dạng badge
- ~~**AC3:** chỉ báo mức độ~~ — bỏ theo quyết định của chủ portfolio
- **AC4:** Given `pnpm build` · When build · Then `/en/quick`, `/vi/quick` vẫn tĩnh; mục là Server Component (không thêm JS phía client)

## 4. Phạm vi kỹ thuật
- **Logic thuần có test (Vitest):** `packages/shared/src/format/index.ts` — `skillGroups` (bảng ánh xạ loại → nhóm) + `groupSkills(skills)` trả về `[{ group, skills }]` theo thứ tự Fullstack, Mobile, AI, Tools
- **Tạo:** `apps/web/components/quick/skills-section.tsx` (Server Component, `Badge` có sẵn)
- **Sửa:** `apps/web/app/[lang]/quick/page.tsx` (thêm sau Dự án); từ điển — `zones.tools`
- **Ngoài phạm vi:** hiển thị/chấm `level`, liên kết kỹ năng → dự án (dữ liệu `projects` dùng cho E03/E04), biểu đồ

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Unit test `groupSkills` (đủ 10 loại vào đúng 4 nhóm, giữ thứ tự, bỏ nhóm rỗng)
- [ ] Kiểm tra tay (HTML đã xong — 4 nhóm, 46 badge; 360px chờ người dùng): HTML có 4 nhóm đúng tiêu đề ở cả hai ngôn ngữ; 360px không cuộn ngang
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
