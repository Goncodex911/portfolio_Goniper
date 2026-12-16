# STORY-E01-S10-2: Quick View — Ngoại ngữ, Chứng chỉ, Giải thưởng

> Story gốc: [E01-S10 · Quick View: Kỹ năng, Ngoại ngữ, Chứng chỉ, Giải thưởng](../docs/stories/E01/E01-S10-qv-ky-nang-ngoai-ngu-cc-giai.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** xem ngoại ngữ kèm trình độ, chứng chỉ có link xác minh và giải thưởng có năm + mô tả
- **Để:** đánh giá đầy đủ hồ sơ và tự kiểm chứng

## 2. Tiền điều kiện
- STORY-E01-S10-1 ✅
- E01-S04 ✅ (`languages` 3 mục; `certificates` 10 mục, 2 mục không có `date`/`url`; `awards` 1 mục có ảnh `public/images/awards/ai-for-impact-2026.webp` 1200×1600)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given mục "Languages"/"Ngoại ngữ" · When hiển thị · Then mỗi ngôn ngữ có tên + trình độ đúng ngôn ngữ trang (và chứng chỉ ngoại ngữ nếu có)
- **AC2:** Given mục "Certificates"/"Chứng chỉ" · When hiển thị · Then mỗi chứng chỉ có tên, đơn vị cấp, tháng/năm (nếu có) và link **"Verify"/"Xác minh"** khi có `url` (tab mới, báo cho trình đọc màn hình); sắp xếp mới nhất trước, mục không có ngày ở cuối
- **AC3:** Given mục "Awards"/"Giải thưởng" · When hiển thị · Then có tiêu đề giải, sự kiện, hạng mục, đơn vị tổ chức, **năm** (từ `date`), **mô tả**, link nguồn nếu có, và ảnh (`next/image`, có `alt` mô tả) nếu có `image`
- **AC4:** Given `pnpm build` · When build · Then `/en/quick`, `/vi/quick` vẫn tĩnh; các mục là Server Component; không lộ số điện thoại/ngày sinh

## 4. Phạm vi kỹ thuật
- **Logic thuần có test (Vitest):** sắp xếp chứng chỉ mới nhất trước, không ngày ở cuối — dùng lại/mở rộng `packages/shared/src/format` (vd. `byNewestDate`) thay vì viết logic trong component
- **Tạo:** `apps/web/components/quick/credentials-section.tsx` (hoặc tách 3 file nếu gọn hơn) — Server Component, dùng `Card`/`Badge`/`buttonVariants` có sẵn
- **Sửa:** `apps/web/app/[lang]/quick/page.tsx` (thêm sau Kỹ năng; xóa comment "arrive in E01-S10"); từ điển — `actions.verify`, `actions.source` nếu cần
- **Ngoài phạm vi:** ảnh chứng chỉ, thêm `url`/`date` còn thiếu vào seed, lightbox phóng to ảnh giải thưởng

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Unit test hàm sắp xếp chứng chỉ (mới nhất trước, không ngày ở cuối, giữ thứ tự khi bằng nhau)
- [ ] Kiểm tra tay (HTML đã xong; 360px chờ người dùng): HTML đủ 3 ngôn ngữ, 10 chứng chỉ (8 link xác minh), 1 giải có ảnh + năm 2026; 360px không cuộn ngang
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`; story E01-S10 ✅ trong epic
