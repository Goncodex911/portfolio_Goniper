# STORY-E01-S06-1: Màn hình chọn chế độ (Khám phá / Xem nhanh)

> Story gốc: [E01-S06 · Màn hình chọn chế độ](../docs/stories/E01/E01-S06-man-hinh-chon-che-do.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** nhà tuyển dụng
- **Tôi muốn:** vào `/<lang>` thấy ngay ai là chủ portfolio và hai lựa chọn "Khám phá thế giới" / "Xem nhanh"
- **Để:** tôi tự quyết định mức thời gian bỏ ra

## 2. Tiền điều kiện
- E01-S05 ✅ (routing `/[lang]`, từ điển có sẵn khóa `modeSelect`: `explore`, `exploreHint`, `comingSoon`, `quickView`, `quickViewHint`)
- E01-S04 ✅ (seed `cvData.profile`: tên, nickname, headline song ngữ)

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given vào `/en` hoặc `/vi` · When trang hiển thị · Then có tên + headline của chủ portfolio (lấy từ `cvData`, không hard-code) và **hai nút lớn** mỗi nút có tên + một dòng mô tả nơi sẽ đến, đúng ngôn ngữ
- **AC2:** Given nút "Xem nhanh" · When bấm (chuột hoặc Enter) · Then sang `/<lang>/quick` (trang tạm có tiêu đề, nội dung thật làm ở S07)
- **AC3:** Given nút "Khám phá thế giới" · When hiển thị · Then có nhãn "Coming soon"/"Sắp ra mắt", ở trạng thái vô hiệu và trình đọc màn hình hiểu được (`aria-disabled`), không dẫn tới trang lỗi
- **AC4:** Given `pnpm build` · When kiểm tra chunk JS của `/[lang]` và `/[lang]/quick` · Then không có `three` (không import Three.js/R3F); `/en`, `/vi`, `/en/quick`, `/vi/quick` vẫn render tĩnh

## 4. Phạm vi kỹ thuật
- **Sửa:** `apps/web/app/[lang]/page.tsx` — thay trang tạm bằng màn hình chọn chế độ (Server Component, dùng `getDictionary`, `cvData.profile`, `Card`/`buttonVariants` shadcn có sẵn)
- **Tạo:** `apps/web/app/[lang]/quick/page.tsx` — trang tạm (tiêu đề + link quay lại), để nút "Xem nhanh" không dẫn tới 404
- **Sửa nếu cần:** từ điển `packages/shared/src/i18n` (vd. khóa nhãn quay lại) — giữ `vi: Dictionary` để typecheck bắt thiếu khóa
- **Package/route liên quan:** `apps/web` (`/[lang]`, `/[lang]/quick`), `packages/shared`
- **Ngoài phạm vi:** nội dung Quick View (S07–S10), thế giới 3D `/world` (E03), dark mode (S11), SEO/metadata (S12), hiệu ứng/animation

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Không có logic mới không tầm thường (chỉ hiển thị) → không cần unit test mới; test từ điển hiện có vẫn pass
- [ ] Kiểm tra tay (HTML + grep đã xong; thử Tab trên trình duyệt chờ người dùng): `/en`, `/vi` đúng ngôn ngữ; Tab tới được nút "Xem nhanh", nút "Khám phá" không bấm được; grep chunk build không có `three`
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
