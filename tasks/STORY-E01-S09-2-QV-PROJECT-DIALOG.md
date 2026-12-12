# STORY-E01-S09-2: Quick View — Dialog chi tiết dự án

> Story gốc: [E01-S09 · Quick View: Dự án](../docs/stories/E01/E01-S09-qv-du-an.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** bấm một card để xem chi tiết dự án theo trình tự bài toán → vai trò → giải pháp → kết quả
- **Để:** đánh giá cách ứng viên giải quyết vấn đề, không chỉ danh sách công nghệ

## 2. Tiền điều kiện
- STORY-E01-S09-1 ✅ (card + bộ lọc trong `project-grid.tsx`)
- ⚠️ Dữ liệu: `results: []` ở cả 4 dự án → mục "Kết quả" **ẩn** khi rỗng (không bịa số liệu); chủ portfolio bổ sung sau qua `/add-content`

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given một card · When bấm nút "View details"/"Xem chi tiết" (chuột hoặc bàn phím) · Then mở Dialog shadcn có sẵn với tiêu đề = tên dự án, `subtitle`, thời gian (`formatPeriod`)
- **AC2:** Given dialog mở · When đọc · Then có 4 mục theo thứ tự, mỗi mục có tiêu đề: **Bài toán** (`summary`) → **Vai trò** (`role` + "Nhóm 6 người"/"Cá nhân" từ `kind`/`teamSize`) → **Giải pháp** (`highlights` dạng bullet) → **Kết quả** (`results` dạng bullet, ẩn nếu rỗng); kèm tech badge và link GitHub/Demo nếu có
- **AC3:** Given dialog mở · When nhấn Esc hoặc nút đóng · Then dialog đóng và focus quay lại nút đã mở nó (hành vi Base UI); focus bị giữ trong dialog khi mở
- **AC4:** Given nội dung dài · When xem ở 360px · Then dialog cuộn được bên trong, không tràn màn hình

## 4. Phạm vi kỹ thuật
- **Sửa:** `apps/web/components/quick/project-grid.tsx` — thêm nút mở + `Dialog`/`DialogContent`/`DialogTitle`/`DialogDescription` (từ `components/ui/dialog.tsx`)
- **Sửa:** từ điển `packages/shared/src/i18n` — `viewDetails`, `problem`, `role`, `solution`, `results`, `team` (có số người), `personal`
- **Có thể cần:** `formatPeriod` phải import được từ client (subpath `./format` đã làm ở task 1)
- **Ngoài phạm vi:** ảnh/gallery trong dialog, URL riêng cho từng dự án (deep link), thêm `results` vào seed

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Không có logic mới không tầm thường (dùng lại `formatPeriod`, chỉ hiển thị) → không cần unit test mới; nếu thêm hàm ghép nhãn "Nhóm N người" thì test hàm đó
- [ ] Kiểm tra tay trên trình duyệt (chờ người dùng thử; nút mở dialog đã kiểm tra qua HTML): mở/đóng bằng chuột, Enter, Esc; focus quay lại; 360px
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
