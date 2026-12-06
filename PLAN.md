# Kế hoạch Portfolio — `portfolio_Goniper`

> **Hướng A — Tự xây dựng.** Portfolio dạng game: nhân vật khám phá một hòn đảo 3D, mỗi khu vực là một phần của CV.
> Đồng thời chính portfolio là một sản phẩm chứng minh 3 định hướng: **Fullstack · Mobile · AI** — với **chi phí 0 đồng**.

- **Chủ sở hữu:** Hiếu Thuận (`Gon` / `Goncodex911`)
- **Repository:** https://github.com/Goncodex911/portfolio_Goniper
- **Thư mục cục bộ:** `d:\CODE\Portforlio`
- **Môi trường:** Windows 10, `Git 2.48.1`, `Node.js v22.19.0`, `npm 10.9.3`, `corepack 0.34.0`

---

## 1. Mục tiêu & nguyên tắc

### Mục tiêu
1. Nhà tuyển dụng nắm được **toàn bộ thông tin trong ≤ 60 giây** (Quick View) — hoặc khám phá sâu nếu muốn (chế độ game).
2. Chứng minh năng lực **Fullstack** (backend, DB, auth, CMS, realtime), **Mobile** (app Expo), **AI** (NPC dùng RAG + function calling).
3. Toàn bộ code tự viết → hiểu sâu từng phần, trả lời được mọi câu hỏi phỏng vấn.

### Nguyên tắc
| # | Nguyên tắc | Ý nghĩa |
|---|---|---|
| 1 | **Luôn có bản chạy được** | Mỗi giai đoạn kết thúc bằng một bản deploy hoạt động. Không "làm xong hết mới deploy". |
| 2 | **Recruiter-first** | Quick View 2D + nút tải CV có mặt từ giai đoạn 1 và luôn truy cập được. 3D là "lớp trải nghiệm thêm". |
| 3 | **Một nguồn dữ liệu** | Nội dung CV định nghĩa một lần (schema Zod dùng chung) — web 3D, Quick View, mobile, AI đều đọc từ đó. |
| 4 | **Chi phí 0 đồng** | Chỉ dùng gói miễn phí; thiết kế để chịu được giới hạn (cache, rate limit, fallback). |
| 5 | **Tài sản gốc** | Thiết kế thế giới, nhân vật của riêng mình; chỉ dùng tài nguyên có giấy phép rõ ràng (CC0, MIT…). Template portfolio khác chỉ để **tham khảo**, không copy. |

---

## 2. Nội dung & ánh xạ lên bản đồ

| Mục nội dung | Khu vực trên đảo | Vùng | Hiển thị |
|---|---|---|---|
| Tên, tuổi, SĐT, email, GitHub, LinkedIn | **Trạm xuất phát** (Spawn) | Trung tâm | Thẻ nhân vật (character card): avatar, "class: Fullstack · Mobile · AI", radar chart 3 nhánh |
| About me | **Nhà của Gon** | Trung tâm | Hộp thoại NPC chữ chạy |
| Học vấn | **Thư viện** | Trung tâm | Timeline trên kệ sách |
| Kinh nghiệm làm việc | **Thị trấn** — mỗi công ty là 1 tòa nhà | 🏙️ Thành phố Fullstack | Vị trí, thời gian, thành tựu đo được |
| Dự án | **Bục trưng bày** rải theo 3 vùng (theo loại dự án) | 🏙️ / 📱 / 🧠 | Ảnh/video, tech stack, vai trò, kết quả, link GitHub/demo |
| Kỹ năng | **Cây kỹ năng** (skill tree) | Trung tâm | Nhánh Fullstack / Mobile / AI / Tools, có cấp độ |
| Ngoại ngữ | **Bến cảng** — cờ trên thuyền | 📱 Bến cảng Mobile | Cờ + trình độ/chứng chỉ |
| Chứng chỉ | **Phòng huy hiệu** | 🧠 Tháp AI | Huy hiệu, click mở link xác minh |
| Giải thưởng | **Đỉnh núi — rương báu** | Đỉnh đảo | Mở rương + hiệu ứng |
| *(meta)* Kiến trúc portfolio | **Phòng "Behind the scenes"** | 🧠 Tháp AI | Sơ đồ kiến trúc tương tác |

**Hệ thống game:** minimap, quest log ("Đã khám phá x/9"), fast travel, thành tựu "Hire me 🏆" khi khám phá đủ, ngày/đêm, âm thanh (tắt được).

**Dự án ứng viên để đưa vào** (cần chọn 4–6, ưu tiên phủ cả 3 hướng): `ApartmentSaleDN`, `PickMe3DPlatform`, `ProjectManagement`, `WorkingSpace`, `FPT_Student`, *(+ dự án Mobile, AI nếu có)*.
Mỗi dự án trình bày theo: **Bài toán → Vai trò của tôi → Giải pháp & công nghệ → Kết quả (số liệu) → Link**.

---

## 3. Kiến trúc (miễn phí)

```mermaid
flowchart LR
    subgraph Vercel["Vercel (Hobby - miễn phí)"]
        WEB["apps/web — Next.js<br/>• Thế giới 3D (R3F)<br/>• Quick View 2D<br/>• /admin (CMS)<br/>• /api (serverless)"]
    end
    subgraph Supabase["Supabase (Free)"]
        DB[(Postgres + pgvector)]
        AUTH[Auth]
        ST[Storage]
        RT[Realtime]
    end
    MOB["apps/mobile — Expo<br/>(APK / Expo Go)"]
    LLM["LLM miễn phí<br/>Gemini → Groq (fallback)"]
    RDS["Upstash Redis<br/>rate limit + cache"]
    GH["GitHub Actions<br/>CI + cron giữ DB hoạt động"]

    WEB --> DB & AUTH & ST & RT
    WEB --> LLM
    WEB --> RDS
    MOB --> WEB
    MOB --> DB
    GH --> WEB
```

### Cấu trúc monorepo (pnpm workspace + Turborepo)
> Bản tóm tắt. Cấu trúc chi tiết và quy tắc phụ thuộc giữa các package: [docs/architecture.md](docs/architecture.md) (là bản chuẩn khi có khác biệt).

```
portfolio_Goniper/
├── apps/
│   ├── web/                  # Next.js (App Router) + TypeScript
│   │   ├── app/
│   │   │   ├── (site)/       # trang chủ: màn hình chọn chế độ, Quick View
│   │   │   ├── world/        # thế giới 3D
│   │   │   ├── admin/        # CMS (cần đăng nhập)
│   │   │   └── api/          # chat AI, contact, revalidate
│   │   ├── game/             # Player, World, zones/, shaders/, systems/
│   │   ├── ui/               # HUD, minimap, quest log, panel, dialog
│   │   └── public/           # models (.glb), textures, cv.pdf
│   └── mobile/               # Expo (React Native) + Expo Router
├── packages/
│   ├── shared/               # Zod schema + types + i18n strings + seed data
│   ├── ai/                   # RAG pipeline, prompt, tools (function calling)
│   └── config/               # tsconfig, eslint dùng chung
├── supabase/                 # migrations SQL, seed, RLS policies
├── .github/workflows/        # ci.yml, keep-alive.yml
├── CLAUDE.md
└── PLAN.md
```

### Tech stack
| Hạng mục | Lựa chọn |
|---|---|
| Ngôn ngữ | TypeScript (strict) toàn bộ |
| Web | Next.js (App Router), Tailwind CSS, shadcn/ui, Framer Motion |
| 3D | Three.js, React Three Fiber, @react-three/drei, @react-three/rapier (vật lý), @react-three/postprocessing, GLSL shader tự viết |
| State | Zustand |
| Backend | Next.js Route Handlers / Server Actions (serverless — **không** dùng server chạy liên tục vì gói miễn phí bị "ngủ") |
| DB / Auth / Storage / Realtime | Supabase (Postgres + pgvector + RLS) |
| Validation | Zod (chia sẻ giữa web, mobile, api) |
| AI | Vercel AI SDK; LLM: Gemini (free tier) → Groq (fallback); embedding tạo sẵn lúc build/seed |
| Rate limit / cache | Upstash Redis (`@upstash/ratelimit`) |
| Email | Resend (free tier) |
| Mobile | Expo + Expo Router, EAS Build (free tier) → phát hành APK qua GitHub Releases |
| i18n | Tiếng Việt + English |
| Test | Vitest (unit), Playwright (E2E Quick View + chat) |
| CI/CD | GitHub Actions + Vercel auto-deploy |
| Theo dõi | Vercel Analytics / Umami, Sentry (free) |
| 3D asset | Blender; Kenney (CC0), Quaternius (CC0), Mixamo (animation) |

### Quyết định kỹ thuật quan trọng
- **Trang công khai được render tĩnh (SSG/ISR)** từ dữ liệu DB, revalidate khi sửa trong CMS → trang vẫn chạy kể cả khi Supabase tạm dừng, tải cực nhanh.
- **Seed data trong `packages/shared`** là bản sao lưu nội dung CV dạng code → có thể khôi phục DB bất kỳ lúc nào.
- **AI không bao giờ làm sập trải nghiệm:** rate limit theo IP → cache câu hỏi phổ biến → fallback nhà cung cấp → fallback FAQ viết sẵn.
- **3D tải lười (lazy):** Quick View không tải Three.js; thế giới 3D chỉ tải khi người xem chọn.

> ⚠️ Giới hạn gói miễn phí (Vercel, Supabase, Gemini, Groq, Upstash, Resend, EAS) thay đổi thường xuyên — kiểm tra trang giá trước mỗi giai đoạn.

---

## 4. Lộ trình triển khai

> Mỗi giai đoạn tương ứng một **epic** (`E00`–`E07`) và được phân rã thành story chi tiết trong [docs/](docs/README.md) — xem tổng quan ở [docs/BACKLOG.md](docs/BACKLOG.md), kiến trúc ở [docs/architecture.md](docs/architecture.md).

```mermaid
flowchart LR
    P0["0. Chuẩn bị"] --> P1["1. MVP Quick View"]
    P1 --> P2["2. Backend + CMS"]
    P2 --> P3["3. Thế giới 3D"]
    P3 --> P4["4. Khu vực + Game"]
    P4 --> P5["5. NPC AI"]
    P5 --> P6["6. Mobile"]
    P6 --> P7["7. Hoàn thiện"]
```

### Giai đoạn 0 — Chuẩn bị (2–3 ngày)
- [ ] **Thu thập nội dung** (quan trọng nhất): thông tin cá nhân, about me, học vấn, kinh nghiệm, 4–6 dự án (ảnh/video, link, kết quả), kỹ năng, ngoại ngữ, chứng chỉ (link xác minh), giải thưởng, ảnh đại diện, **CV PDF**. Viết cả bản VI + EN.
- [ ] **Git qua SSH** (lỗi `SEC_E_UNTRUSTED_ROOT` khi dùng HTTPS thường do antivirus/proxy chặn SSL):
  ```powershell
  ssh-keygen -t ed25519 -C "goncodex911"
  # Thêm nội dung file ~/.ssh/id_ed25519.pub vào GitHub → Settings → SSH keys
  ssh -T git@github.com
  ```
- [ ] **Kết nối thư mục với repo:**
  ```powershell
  git init
  git remote add origin git@github.com:Goncodex911/portfolio_Goniper.git
  git fetch origin
  # Nếu repo đã có nhánh main:
  git checkout -b main origin/main
  # Nếu repo đang trống:
  git branch -M main
  git add . ; git commit -m "chore: init plan"
  git push -u origin main
  ```
- [ ] `corepack enable` → dùng `pnpm`.
- [ ] Tạo tài khoản miễn phí: Vercel, Supabase, Upstash, Google AI Studio (Gemini), Groq, Resend, Expo.
- [ ] Phác thảo bản đồ đảo trên giấy/Figma: vị trí 9 khu + 3 vùng + đường đi.

**Hoàn thành khi:** có đủ nội dung CV dạng text + ảnh, push được lên GitHub.

### Giai đoạn 1 — Monorepo + MVP Quick View (1 tuần)
- [ ] Khởi tạo pnpm workspace + Turborepo; `apps/web` (Next.js + Tailwind), `packages/shared`, `packages/config`.
- [ ] Cài **shadcn/ui** (`pnpm dlx shadcn@latest init`) + các component cơ bản; cấu hình **shadcn MCP** cho Claude Code.
- [ ] Định nghĩa **schema Zod** cho: Profile, Education, Experience, Project, Skill, Language, Certificate, Award.
- [ ] Nhập nội dung CV vào seed data (`packages/shared/src/seed/`).
- [ ] Làm **Quick View 2D** đầy đủ 9 mục, responsive, dark/light, nút **Tải CV**.
- [ ] Màn hình vào trang: **[🎮 Khám phá thế giới]** (tạm "Coming soon") / **[📄 Xem nhanh]**.
- [ ] SEO: metadata, Open Graph image, JSON-LD `Person`, sitemap, favicon.
- [ ] i18n VI/EN.
- [ ] CI GitHub Actions: lint + typecheck + test + build.
- [ ] Deploy Vercel.

**Hoàn thành khi:** gửi link cho nhà tuyển dụng được ngay; Lighthouse ≥ 90 mọi hạng mục.

### Giai đoạn 2 — Backend + CMS (1–2 tuần) · *chứng minh Fullstack*
- [ ] Supabase: migrations cho các bảng nội dung + `messages` (liên hệ) + `guestbook` + `events` (analytics); bật **RLS** (public chỉ đọc, admin mới ghi).
- [ ] Script seed từ `packages/shared` → DB.
- [ ] Quick View đọc từ DB (SSG/ISR) thay vì file tĩnh.
- [ ] `/admin`: đăng nhập Supabase Auth (chỉ tài khoản của tôi), CRUD toàn bộ nội dung, upload ảnh lên Storage, gọi revalidate sau khi lưu.
- [ ] Form liên hệ: validate Zod, chống spam (honeypot + rate limit Upstash), gửi email qua Resend.
- [ ] Dashboard thống kê đơn giản trong `/admin` (lượt xem theo mục).
- [ ] Workflow `keep-alive.yml` (cron vài ngày/lần) giữ Supabase không bị tạm dừng.
- [ ] Test: unit cho validation, E2E cho form liên hệ.

**Hoàn thành khi:** sửa nội dung trong `/admin` → trang công khai tự cập nhật, không cần sửa code.

### Giai đoạn 3 — Thế giới 3D cơ bản (2 tuần)
- [ ] Route `/world`: Canvas R3F, ánh sáng, bầu trời, sương mù, màn hình loading có tiến trình.
- [ ] Địa hình đảo (Blender → `.glb`, nén Draco/meshopt bằng `gltf-transform`).
- [ ] Nhân vật (model riêng/CC0 + animation Mixamo): idle, đi, chạy, nhảy.
- [ ] Điều khiển WASD/phím mũi tên + **joystick ảo** trên mobile; camera bám theo nhân vật.
- [ ] Vật lý & va chạm (Rapier).
- [ ] Tự phát hiện máy yếu / không có WebGL → chuyển về Quick View.

**Hoàn thành khi:** đi lại mượt (≥ 50 FPS trên laptop phổ thông), tải lần đầu ≤ 5 MB.

### Giai đoạn 4 — Khu vực & hệ thống game (2 tuần)
- [ ] 9 khu vực + 3 vùng theo bảng mục 2; mỗi khu có vùng trigger (sensor) → mở panel nội dung từ DB.
- [ ] HUD: minimap, quest log, fast travel, nút Quick View + Tải CV luôn hiển thị.
- [ ] Thành tựu "Hire me 🏆" khi khám phá đủ; lưu tiến độ `localStorage`.
- [ ] Shader nước & cỏ (GLSL), postprocessing (bloom, vignette), chu kỳ ngày/đêm.
- [ ] Âm thanh nền + hiệu ứng (Howler.js), mặc định tắt, có nút bật.
- [ ] Tối ưu: instancing, LOD, lazy load model theo vùng.
- [ ] Accessibility: điều hướng bàn phím cho panel, giảm chuyển động khi `prefers-reduced-motion`.

**Hoàn thành khi:** khám phá được toàn bộ nội dung CV trong thế giới 3D.

### Giai đoạn 5 — NPC AI hướng dẫn viên (1–2 tuần) · *chứng minh AI*
- [ ] `packages/ai`: chia nhỏ nội dung CV + README dự án → embedding → lưu pgvector (chạy khi seed / khi CMS cập nhật).
- [ ] `/api/chat`: RAG (truy xuất → trả lời có trích nguồn), **streaming**, VI/EN.
- [ ] **Function calling:** `teleport(zone)`, `openProject(id)`, `downloadCV()` — NPC điều khiển được thế giới.
- [ ] **JD Matching:** dán mô tả công việc → điểm phù hợp, kỹ năng khớp/thiếu, dự án liên quan + đường đi trên bản đồ.
- [ ] Guardrails: chỉ trả lời về chủ đề portfolio, chống prompt injection, không bịa thông tin.
- [ ] Rate limit (vd. 10 câu/giờ/IP), cache, fallback Gemini → Groq → FAQ viết sẵn.
- [ ] Bộ đánh giá (eval) nhỏ: 20–30 câu hỏi mẫu + đáp án mong đợi, chạy trong CI.
- [ ] Chat cũng có trong Quick View (không chỉ trong 3D).

**Hoàn thành khi:** hỏi "bạn này có làm React Native chưa?" → trả lời đúng, có dẫn dự án, và dịch chuyển tới đó.

### Giai đoạn 6 — App Mobile (1–2 tuần) · *chứng minh Mobile*
- [ ] `apps/mobile`: Expo + Expo Router, dùng chung `packages/shared` (schema, types, i18n).
- [ ] Màn hình: Hồ sơ, Dự án, Kỹ năng, Timeline (học vấn + kinh nghiệm), Chứng chỉ & Giải thưởng, Chat với NPC AI.
- [ ] Offline cache, pull-to-refresh, dark mode, animation (Reanimated).
- [ ] *(Tuỳ chọn)* Push notification khi có dự án mới; xem mô hình hòn đảo 3D thu nhỏ.
- [ ] Build APK bằng EAS (free) → GitHub Releases; QR code tải app đặt ở **Bến cảng** và Quick View.
- [ ] Quay video demo cho người dùng iPhone.

**Hoàn thành khi:** cài APK trên Android, dữ liệu đồng bộ với web.

### Giai đoạn 7 — Hoàn thiện (liên tục)
- [ ] Multiplayer nhẹ: thấy "bóng ma" người xem khác (Supabase Realtime Presence).
- [ ] Phòng "Behind the scenes": sơ đồ kiến trúc 3D tương tác.
- [ ] PWA (cài được, offline Quick View).
- [ ] Sentry, Analytics; kiểm tra Lighthouse, test trên máy yếu và nhiều trình duyệt.
- [ ] **README** chất lượng: GIF demo, sơ đồ kiến trúc, quyết định kỹ thuật, "thiết kế chi phí 0 đồng", hướng dẫn chạy.
- [ ] *(Tuỳ chọn)* Tên miền riêng (~10–15 USD/năm) hoặc subdomain miễn phí `is-a.dev`.

---

## 5. Rủi ro & cách xử lý

| Rủi ro | Cách xử lý |
|---|---|
| Phạm vi quá lớn, bỏ dở giữa chừng | Mỗi giai đoạn đều deploy được; Quick View xong ở tuần 1 là đã dùng nộp hồ sơ được |
| 3D nặng, giật trên máy yếu/mobile | Ngân sách tải ≤ 5 MB, nén model, LOD, instancing, tự fallback về Quick View |
| Supabase bị tạm dừng | Trang công khai render tĩnh + cron keep-alive |
| Hết hạn mức AI / bị lạm dụng | Rate limit, cache, đa nhà cung cấp, fallback FAQ |
| Giới hạn gói miễn phí thay đổi | Tách lớp gọi dịch vụ (adapter) để đổi nhà cung cấp dễ dàng |
| Expo + pnpm monorepo lỗi resolve module | Làm theo hướng dẫn monorepo chính thức của Expo; nếu cần đặt `node-linker=hoisted` trong `.npmrc` |
| Lộ khóa API | Chỉ dùng biến môi trường trên Vercel/EAS; `.env*` trong `.gitignore`; không gọi LLM từ client |

---

## 6. Quyết định cần chốt

1. **Ngôn ngữ mặc định** của trang: VI hay EN? (đề xuất: EN mặc định, có nút đổi VI)
2. **Phong cách hình ảnh** thế giới: low-poly sáng màu / pixel-voxel / fantasy tối?
3. **Danh sách 4–6 dự án** đưa vào và mỗi dự án thuộc vùng nào (Fullstack / Mobile / AI).
4. **Thông tin cá nhân công khai:** có hiển thị SĐT và tuổi trên web công khai không? (đề xuất: SĐT chỉ hiện trong CV PDF hoặc sau khi bấm "Hiện số" để tránh spam)
