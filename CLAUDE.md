# CLAUDE.md — portfolio_Goniper

Portfolio dạng game: nhân vật khám phá hòn đảo 3D, mỗi khu vực là một phần CV. Đồng thời là sản phẩm chứng minh Fullstack · Mobile · AI, chạy hoàn toàn trên gói miễn phí.
Kế hoạch chi tiết và tiến độ: xem `PLAN.md` (đánh dấu `[x]` khi hoàn thành một mục).

## Giao tiếp
- Trả lời người dùng bằng **tiếng Việt**. Code, tên biến, commit message bằng **tiếng Anh**.
- Trước khi làm một giai đoạn mới trong `PLAN.md`, tóm tắt ngắn các bước sẽ làm.

## Quy trình làm story (BẮT BUỘC — người dùng đặt 11/12/2026)
1. Story trong `docs/stories` chưa phân rã → **`bmad create story`** (skill `bmad-create-story`) chia thành task trong `tasks/STORY-E0x-Syy-<n>-*.md`, ghi vào `tasks/INDEX.md`, cho người dùng duyệt.
2. Lập trình từng task bằng **`bmad dev`** (skill `bmad-dev`).
3. Khi code luôn bật **ponytail** (`ponytail:ponytail`, mức `full` mặc định).
4. Xong mỗi task → review bằng **`ponytail:ponytail-review`**, sửa phát hiện, rồi mới báo xong và hỏi commit.

## Quản lý công việc (epic → story → task)
- Tài liệu: `docs/architecture.md` (kiến trúc), `docs/BACKLOG.md`, `docs/epics/E0x-*.md`, `docs/stories/E0x/E0x-Syy-*.md`. Quy trình chi tiết: `docs/README.md`.
- Khi làm một story: đọc story + epic của nó, kiểm tra `depends_on` đã `done`, chỉ làm trong phạm vi tiêu chí chấp nhận. Việc phát sinh → đề xuất story mới theo `docs/templates/story.md`.
- Bắt đầu: `status: in-progress` + 🟨 trong bảng epic. Xong: `status: done` + ✅ trong bảng epic, và đánh dấu mục tương ứng trong `PLAN.md` khi cả giai đoạn xong.
- Commit message kèm ID story, vd. `feat(web): quick view projects (E01-S09)`.
- Thay đổi kiến trúc quan trọng → thêm dòng vào bảng ADR trong `docs/architecture.md`.

## Kiến trúc
- Monorepo pnpm workspace + Turborepo.
  - `apps/web` — Next.js (App Router): thế giới 3D `/world`, Quick View, `/admin` (CMS), `/api` (serverless).
  - `apps/mobile` — Expo + Expo Router.
  - `packages/shared` — Zod schema, types, i18n, seed data (nguồn dữ liệu duy nhất).
  - `packages/ai` — RAG, prompt, tools cho NPC.
  - `supabase/` — migrations, RLS policies.
- Backend: Supabase (Postgres + pgvector + Auth + Storage + Realtime), Upstash Redis, LLM Gemini → Groq fallback.

## Lệnh thường dùng
- `pnpm install` — cài dependencies (pnpm 10, ghim trong `packageManager`)
- `pnpm dev` — chạy tất cả app ở chế độ dev (Turborepo)
- `pnpm lint` · `pnpm typecheck` · `pnpm test` · `pnpm build` — chạy qua `turbo run` cho mọi package có script tương ứng
- `pnpm format` · `pnpm format:check` — Prettier (bỏ qua `*.md`, `.claude/`, lockfile)
- `pnpm test:e2e` — build rồi chạy Playwright (Chromium) cho web. CI (`.github/workflows/ci.yml`) chạy format:check → lint → typecheck → test → build → test:e2e trên mọi push và PR vào `main`; xem tab Actions hoặc `gh run list`
- `.github/workflows/keep-alive.yml` — 3 ngày đọc DB production một lần để Supabase Free không tạm dừng (chỉ chạy từ `main`; cần GitHub secret `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`). Job đỏ = DB lỗi/tạm dừng, GitHub gửi email
- `pnpm db:test` — dựng Postgres local (cần Docker), **xóa và tạo lại DB local** từ `supabase/migrations` + seed, rồi chạy test quyền pgTAP trong `supabase/tests`. Tạo migration: `pnpm exec supabase migration new <ten>`. CLI bản 3 mặc định là local; lệnh lên cloud phải có `--remote`
- `pnpm db:seed` — sinh `supabase/seed.sql` (gitignored) từ `cvData` rồi upsert vào DB local, chạy lại bao nhiêu lần cũng được. `pnpm db:seed:remote` ghi lên cloud (CLI hỏi xác nhận, chỉ chạy khi người dùng đồng ý)
- `pnpm db:types` — sinh `packages/shared/src/db/database.types.ts` từ DB local (chạy sau mỗi migration rồi commit file này); `toRows` gắn kiểu theo nó nên đổi tên cột sẽ làm typecheck lỗi
- `pnpm --filter web dev` — chỉ chạy web (http://localhost:3000)
- Dữ liệu CV ở web luôn lấy qua `getCv()` (`apps/web/lib/cv.ts`, cache tag `cv`): đọc Supabase bằng `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; thiếu env/DB lỗi/dữ liệu sai schema → dùng `cvData` (CI build bằng seed). Không import `cvData` trực tiếp trong trang/component
- Làm mới dữ liệu CV trên trang tĩnh: `curl -X POST <site>/api/revalidate -H "Authorization: Bearer $REVALIDATE_SECRET"` → `revalidateTag("cv", "max")`; lượt xem kế tiếp nhận bản cũ và kích hoạt làm mới, lượt sau đó có dữ liệu mới. `REVALIDATE_SECRET` (≥ 32 ký tự ngẫu nhiên) chỉ đặt trên Vercel; thiếu hoặc ngắn hơn → luôn 401
- `/admin`: đăng nhập magic link Supabase (`/admin/login` → email → `/auth/callback`). Quyền admin = `app_metadata.role = "admin"` **và** email = `ADMIN_EMAIL` (env server, không `NEXT_PUBLIC_`), kiểm bằng `getAdmin()` (`apps/web/lib/admin.ts`, dùng `auth.getUser()`). Đăng ký mới tắt trên Supabase; tài khoản admin tạo tay trong Dashboard. Phần đọc cookie phải nằm trong `<Suspense>` (cacheComponents)
- Thêm component shadcn: `cd apps/web && pnpm dlx shadcn@latest add <ten>` (MCP `shadcn` trong `.mcp.json` trỏ vào `apps/web`)
- Next.js 16 có thay đổi lớn: đọc `apps/web/AGENTS.md` và docs trong `apps/web/node_modules/next/dist/docs/` trước khi viết code Next.

## Cấu hình dùng chung (`packages/config`)
- TypeScript: package mới `extends: "@portfolio/config/tsconfig/base.json"` (strict, `noUncheckedIndexedAccess`).
- ESLint (flat config): `eslint.config.js` của package chỉ cần `export { default } from "@portfolio/config/eslint";`.
- TypeScript ghim `~6.0` vì typescript-eslint chưa hỗ trợ TS 7.

## Quy tắc bắt buộc
1. **Chi phí 0 đồng:** không thêm dịch vụ trả phí hay server chạy liên tục. Backend là serverless (Route Handlers / Server Actions).
2. **Một nguồn dữ liệu:** nội dung CV không hard-code trong component. Luôn đi qua schema trong `packages/shared`.
3. **Recruiter-first:** Quick View và nút Tải CV phải luôn hoạt động; không để Quick View import Three.js.
4. **Bảo mật:** không bao giờ commit hay đọc `.env*`; khóa API chỉ dùng phía server; mọi bảng Supabase bật RLS.
5. **AI:** mọi endpoint AI phải có rate limit + fallback; không gọi LLM từ client.
6. **3D:** model `.glb` phải nén (Draco/meshopt); giữ tải lần đầu ≤ 5 MB; tôn trọng `prefers-reduced-motion`.
7. **Tài sản:** chỉ dùng asset có giấy phép rõ ràng (CC0/MIT; riêng font cho phép SIL OFL 1.1), ghi nguồn vào `CREDITS.md`. Không sao chép nhân vật/bản đồ của game có sẵn hay code của template portfolio khác.
8. TypeScript strict, không dùng `any` nếu tránh được. Validate input bằng Zod ở mọi ranh giới (API, form).

## Hoàn thành một tác vụ
Trước khi báo xong: chạy `pnpm lint && pnpm typecheck && pnpm test` (và `pnpm build` nếu sửa cấu hình/route). Báo rõ lệnh nào đã chạy và kết quả.

## Git
- **Không bao giờ commit hay push thẳng lên `main`.** Không dùng nhánh `develop` nữa (người dùng đặt 28/12/2026).
- Luồng nhánh: `feat/<ten-viec>` (tách từ `main`) → push nhánh feat → **Pull Request vào `main`** (`gh pr create --base main`; đã có PR đang mở thì push sẽ tự cập nhật PR đó).
  - Tên nhánh: `feat/` + tên việc dạng chữ thường, không dấu, nối bằng `-`, vd. `feat/quick-view-projects`.
  - Merge PR chỉ khi người dùng yêu cầu và CI xanh; dùng merge commit (không squash) để giữ lịch sử từng tính năng. Merge vào `main` = phát hành (Vercel deploy production từ `main`).
- Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`; kèm ID story nếu có.
- Chỉ commit/push khi người dùng yêu cầu. Remote dùng SSH.
