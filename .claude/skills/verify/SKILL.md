---
name: verify
description: Kiểm tra chất lượng toàn bộ dự án trước khi commit hoặc deploy — lint, typecheck, test, build, và kiểm tra các quy tắc riêng của portfolio (bundle Quick View, kích thước model 3D, lộ khóa API).
---

# Kiểm tra trước khi commit / deploy

Chạy lần lượt, dừng và báo lỗi ở bước đầu tiên thất bại:

1. `pnpm lint`
2. `pnpm typecheck`
3. `pnpm test`
4. `pnpm build`

Sau đó kiểm tra các quy tắc riêng (xem `CLAUDE.md`):

- **Quick View không import Three.js:** tìm `three`, `@react-three` trong các file thuộc route Quick View.
- **Model 3D:** liệt kê file `.glb` trong `apps/web/public`; cảnh báo file > 2 MB hoặc tổng > 5 MB.
- **Bí mật:** tìm chuỗi giống khóa API (`sk-`, `AIza`, `gsk_`, `eyJ`) trong file đã thay đổi (`git diff`), và đảm bảo không có file `.env*` nào được git theo dõi (`git ls-files | grep .env`).
- **Nội dung hard-code:** cảnh báo nếu component chứa thông tin CV thay vì đọc từ `packages/shared`.

Báo cáo dạng bảng: bước — kết quả (✅/❌) — ghi chú.
