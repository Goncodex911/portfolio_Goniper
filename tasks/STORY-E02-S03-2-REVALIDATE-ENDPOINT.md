# STORY-E02-S03-2: Endpoint `/api/revalidate` bảo vệ bằng secret

> Story gốc: [E02-S03 · Lớp truy cập dữ liệu + ISR](../docs/stories/E02/E02-S03-data-layer-isr.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** chủ portfolio
- **Tôi muốn:** gọi một endpoint để trang tĩnh lấy dữ liệu mới từ DB mà không cần build lại
- **Để:** sửa nội dung (sau này qua CMS) là hiện lên trang trong vài giây

## 2. Tiền điều kiện
- STORY-E02-S03-1 ✅ (`getCv` có `cacheTag("cv")`)
- Người dùng tự tạo `REVALIDATE_SECRET` (chuỗi ngẫu nhiên ≥ 32 ký tự) và thêm vào Vercel; không dán vào chat

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given header `Authorization: Bearer <REVALIDATE_SECRET>` đúng · When `POST /api/revalidate` · Then gọi `revalidateTag("cv", "max")`, trả 200 `{ revalidated: true }`
- **AC2:** Given thiếu header, sai secret, hoặc server chưa đặt `REVALIDATE_SECRET` · When gọi · Then trả 401, không revalidate; so sánh secret bằng thời gian hằng (`timingSafeEqual`)
- **AC3:** Given method khác POST · When gọi · Then 405 (mặc định của Route Handler)
- **AC4:** Given production đã deploy · When đổi một giá trị trên DB rồi gọi endpoint · Then lượt xem kế tiếp sau đó hiện giá trị mới; trả lại giá trị cũ và revalidate lần nữa

## 4. Phạm vi kỹ thuật
- **Tạo:** `apps/web/app/api/revalidate/route.ts`, test cho phần kiểm secret
- **Sửa:** `CLAUDE.md` (cách gọi revalidate), `docs/architecture.md` (ADR nếu chọn cách cache khác dự kiến)
- **Ngoài phạm vi:** CMS tự gọi revalidate (S05), rate limit (endpoint chỉ revalidate, không tốn tiền; secret là đủ)

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Test: đúng secret → 200; thiếu/sai/server không có secret → 401
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [x] AC4: dời sang E02-S05 (CMS tự gọi endpoint sau khi lưu) theo quyết định của người dùng 02/01/2027
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`; story E02-S03 ✅ trong epic

## 6. Kết quả (28/12/2026)
- `next start` local: POST không header → 401, sai secret → 401, đúng secret → 200 `{ revalidated: true }`, GET → 405.
- Unit test `isAuthorized`: đúng secret; thiếu/sai/không có `Bearer`/rỗng; server không có secret; secret < 32 ký tự → từ chối.
- Review: secret ngắn có thể bị dò vì endpoint không rate limit → coi secret < 32 ký tự như chưa đặt.
- Còn lại: AC4 trên production sau khi merge và đặt `REVALIDATE_SECRET` trên Vercel.
- 28/12: PR #14 bỏ khoảng trắng/xuống dòng quanh secret (giá trị dán vào Vercel có thể kèm `\r\n`).
- 02/01/2027: người dùng chọn không thử secret thủ công; AC4 (đổi DB → gọi endpoint → trang cập nhật) được kiểm khi CMS E02-S05 gọi endpoint. Trang vẫn tự làm mới mỗi giờ (`cacheLife("hours")`).
