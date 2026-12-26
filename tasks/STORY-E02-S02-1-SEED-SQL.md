# STORY-E02-S02-1: `pnpm db:seed` sinh SQL upsert từ `cvData`

> Story gốc: [E02-S02 · Script seed DB & sinh types](../docs/stories/E02/E02-S02-seed-db-gen-types.md) · Trạng thái: done

## 1. Mô tả (User Story)
- **Là:** lập trình viên (Gon)
- **Tôi muốn:** đổ dữ liệu CV trong `packages/shared` vào DB bằng một lệnh
- **Để:** dựng DB local cho dev/test và khôi phục DB bất kỳ lúc nào

## 2. Tiền điều kiện
- E02-S01 ✅ (10 bảng + RLS ở local và production), E01-S04 ✅ (`cvData`)
- Docker Desktop chạy khi test local

## 3. Tiêu chí chấp nhận (Gherkin)
- **AC1:** Given `cvData` · When chạy hàm sinh SQL · Then mỗi bảng nội dung có một câu `insert … on conflict (id) do update`; tên trường đổi sang snake_case (`fullName` → `full_name`, `teamSize` → `team_size`); `position` theo thứ tự trong seed; `skills`/`languages` có `id` kebab-case suy ra từ tên, không trùng nhau
- **AC2:** Given DB local · When `pnpm db:seed` chạy 2 lần · Then số dòng mỗi bảng bằng số phần tử trong `cvData` (1 profile, 64 skills…), không trùng; dữ liệu thỏa mọi CHECK của migration
- **AC3:** Given dữ liệu đọc lại từ DB local · When đổi về dạng `Cv` và parse bằng Zod schema `cv` · Then hợp lệ và bằng `cvData` (khứ hồi không mất dữ liệu)
- **AC4:** Given `pnpm db:seed` không có cờ · Then chỉ chạy vào DB **local**; vào production phải gọi riêng `pnpm db:seed:remote`, và CLI hỏi xác nhận trước khi ghi
- **AC5:** Given `pnpm db:test` · When chạy · Then dựng DB, nạp seed, rồi chạy test pgTAP (dữ liệu thật được kiểm tra với CHECK của migration ở mỗi lần CI)

## 4. Phạm vi kỹ thuật
- **Tạo:** `packages/shared/src/db/index.ts` (`toRows(cv)`: Cv → dòng theo bảng, và `fromRows` ngược lại; `seedSql(cv)`), `packages/shared/src/db/db.test.ts`, `scripts/seed.ts` (in SQL ra `supabase/seed.sql`)
- **Sửa:** `package.json` (`db:seed`, `db:seed:remote`, `db:test`; devDependency `tsx` để chạy TypeScript), `.gitignore` (`supabase/seed.sql` là file sinh ra), `supabase/config.jsonc` nếu cần, `CLAUDE.md` (lệnh mới)
- **Cách ghi an toàn:** mỗi bảng là một chuỗi JSON đặt trong dollar-quote rồi `jsonb_populate_recordset`, không ghép giá trị thẳng vào SQL. Seed chạy bằng quyền đăng nhập của Supabase CLI, **không cần secret key trong `.env`**
- **Ngoài phạm vi:** xóa dòng không còn trong seed (seed chỉ upsert), đọc DB từ web (S03), sinh types (S02-2), chạy seed lên production (S02-2)

## 5. Kiểm thử & Định nghĩa hoàn thành
- [x] Unit test: đổi tên trường, `position`, id kebab không trùng, khứ hồi `toRows` → `fromRows` bằng `cvData`
- [x] Chạy `pnpm db:seed` 2 lần trên local, đếm dòng; `pnpm db:test` pass
- [x] `pnpm lint && pnpm typecheck && pnpm test` pass
- [x] Đã review bằng `ponytail-review`, xử lý các phát hiện
- [x] Cập nhật trạng thái trong `tasks/INDEX.md`
