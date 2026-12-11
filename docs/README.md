# Tài liệu dự án

| File / thư mục | Nội dung |
|---|---|
| [architecture.md](architecture.md) | Kiến trúc hệ thống, cấu trúc thư mục, luồng dữ liệu, bảo mật, quyết định kỹ thuật |
| [BACKLOG.md](BACKLOG.md) | Tổng quan 8 epic và số story |
| [epics/](epics/) | Mỗi epic = một giai đoạn trong [PLAN.md](../PLAN.md): mục tiêu, phạm vi, danh sách story, định nghĩa hoàn thành |
| [stories/](stories/) | Story phân rã từ epic, chia theo thư mục `E00` … `E07` |
| [templates/](templates/) | Mẫu để tạo epic / story mới |
| [design/](design/) | Phác thảo bản đồ, moodboard, ảnh thiết kế |

## Quy ước

- **ID:** epic `E01`, story `E01-S03` (story thứ 3 của epic 1). File: `E01-S03-<slug>.md`.
- **Trạng thái** (trong phần metadata đầu file): `todo` → `in-progress` → `done`.
- **Ưu tiên:** `must` (bắt buộc cho epic) · `should` (nên có) · `could` (làm nếu còn thời gian).
- **Ước lượng:** `S` ≤ nửa ngày · `M` 1–2 ngày · `L` 3–5 ngày. Story lớn hơn `L` → tách nhỏ.
- **Phụ thuộc:** `depends_on` liệt kê story phải xong trước.

> **Bắt buộc:** story → `bmad create story` (chia thành task trong [`tasks/`](../tasks/INDEX.md)) → `bmad dev` từng task (bật ponytail) → `ponytail-review` → hỏi commit. Chi tiết: mục "Quy trình làm story" trong `CLAUDE.md`.

## Quy trình làm một story

1. Chọn story `todo` có mọi `depends_on` đã `done`, ưu tiên `must`.
2. Đổi `status: in-progress`, đổi ⬜ thành 🟨 trong bảng của epic.
3. Làm theo **tiêu chí chấp nhận**; nếu phát sinh việc ngoài phạm vi → tạo story mới thay vì làm luôn.
4. Kiểm tra theo **định nghĩa hoàn thành** (`/verify` với story có code).
5. Đổi `status: done`, đánh dấu ✅ trong bảng epic; commit với message chứa ID, vd. `feat(web): quick view projects (E01-S09)`.
   - Làm trên nhánh `feat/<ten-viec>` tách từ `develop` → push → merge vào `develop` → (khi phát hành) merge `develop` vào `main`. **Không push thẳng lên `main`.**
6. Khi mọi story `must` của epic xong và đạt DoD epic → đổi trạng thái epic và đánh dấu giai đoạn trong PLAN.md.

### Prompt mẫu với Claude Code
```
Làm story @docs/stories/E01/E01-S03-zod-schema-noi-dung.md.
Đọc epic liên quan trước, trình bày kế hoạch ngắn rồi mới code.
```
```
Story tiếp theo nên làm là gì? Xét trạng thái và phụ thuộc trong docs/stories.
```
```
Tách story E04-S06 thành các story nhỏ hơn theo mẫu docs/templates/story.md.
```
