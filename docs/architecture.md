# Kiến trúc — portfolio_Goniper

> Tài liệu mô tả cấu trúc hệ thống. Kế hoạch & lộ trình: [PLAN.md](../PLAN.md). Backlog: [BACKLOG.md](BACKLOG.md).

## 1. Tổng quan

Một sản phẩm, ba cách tiếp cận cùng một nguồn dữ liệu:

| Bề mặt | Dành cho | Công nghệ |
|---|---|---|
| **Quick View** (2D) | Nhà tuyển dụng cần xem nhanh | Next.js, Tailwind, shadcn/ui |
| **Thế giới 3D** `/world` | Người muốn khám phá | React Three Fiber, Rapier |
| **App mobile** | Người xem trên điện thoại | Expo (React Native) |
| **NPC AI** (có mặt ở cả 3) | Hỏi đáp, so khớp JD | Vercel AI SDK, RAG trên pgvector |
| **CMS** `/admin` | Chủ portfolio | Next.js Server Actions, Supabase Auth |

Ràng buộc xuyên suốt: **chi phí 0 đồng** → chỉ serverless + gói miễn phí.

## 2. Sơ đồ hệ thống

```mermaid
flowchart TB
    subgraph Client["Người dùng"]
        BR["Trình duyệt<br/>Quick View · /world · /admin"]
        APP["App Expo (Android)"]
    end

    subgraph Vercel["Vercel — apps/web (Next.js)"]
        PAGES["Trang tĩnh SSG/ISR"]
        SA["Server Actions (CMS)"]
        API["Route Handlers<br/>/api/chat · /api/contact · /api/revalidate"]
    end

    subgraph Supabase
        PG[("Postgres<br/>nội dung · messages · events · documents(pgvector)")]
        AUTH["Auth"]
        STO["Storage (ảnh)"]
        RT["Realtime Presence"]
    end

    REDIS["Upstash Redis<br/>rate limit · cache"]
    LLM["Gemini → Groq<br/>(fallback FAQ)"]
    MAIL["Resend"]

    BR --> PAGES
    BR --> SA
    BR --> API
    BR -. "presence" .-> RT
    APP --> API
    APP -- "chỉ đọc (RLS)" --> PG
    PAGES -- "build / revalidate" --> PG
    SA --> PG & STO & AUTH
    API --> REDIS
    API --> LLM
    API --> PG
    API --> MAIL
```

## 3. Cấu trúc thư mục

```
portfolio_Goniper/
├── apps/
│   ├── web/                        # Next.js (App Router)
│   │   ├── app/
│   │   │   ├── [locale]/           # vi | en
│   │   │   │   ├── page.tsx        # màn hình chọn chế độ
│   │   │   │   ├── quick/          # Quick View 2D
│   │   │   │   └── world/          # thế giới 3D (tải lười)
│   │   │   ├── admin/              # CMS (bảo vệ bằng middleware)
│   │   │   └── api/                # chat, contact, revalidate
│   │   ├── components/             # UI dùng chung (shadcn + panel nội dung)
│   │   ├── game/                   # chỉ dùng trong /world
│   │   │   ├── player/  world/  zones/  systems/  shaders/
│   │   ├── lib/                    # data layer, supabase client, i18n
│   │   └── public/                 # models/*.glb, textures, cv/*.pdf
│   └── mobile/                     # Expo + Expo Router
├── packages/
│   ├── shared/                     # NGUỒN DỮ LIỆU DUY NHẤT
│   │   └── src/ schema/  seed/  i18n/  types/
│   ├── ai/                         # chunking, embedding, retrieval, prompts, tools
│   └── config/                     # tsconfig, eslint, prettier
├── supabase/
│   ├── migrations/                 # SQL + RLS
│   └── seed/                       # (nếu cần) script seed
├── assets/                         # nội dung gốc: ảnh, CV PDF (trước khi tối ưu)
├── docs/
│   ├── architecture.md             # tài liệu này
│   ├── BACKLOG.md                  # tổng quan epic
│   ├── epics/                      # E00 … E07
│   ├── stories/E0x/                # story phân rã từ từng epic
│   ├── templates/                  # mẫu epic / story
│   └── design/                     # phác thảo bản đồ, moodboard
├── .github/workflows/              # ci.yml, keep-alive.yml
└── .claude/                        # cấu hình & skill của Claude Code
```

### Quy tắc phụ thuộc giữa các phần

```mermaid
flowchart LR
    web["apps/web"] --> shared["packages/shared"]
    web --> ai["packages/ai"]
    mobile["apps/mobile"] --> shared
    ai --> shared
    shared -.->|"không phụ thuộc gì"| X(( ))
```

- `packages/shared` **không** import từ app nào, không chứa code chạy riêng cho Node hay trình duyệt.
- `packages/ai` chỉ chạy phía server (không bao giờ import vào client component hoặc mobile).
- `app/[locale]/quick` **không** import `game/` hay `three` → Quick View luôn nhẹ.

## 4. Luồng dữ liệu nội dung

```mermaid
flowchart LR
    SEED["packages/shared/seed<br/>(bản sao lưu dạng code)"] -- "pnpm db:seed" --> DB[(Supabase)]
    CMS["/admin"] -- "Server Action + Zod" --> DB
    CMS -- "revalidate" --> PAGES["Trang tĩnh"]
    DB -- "build / ISR" --> PAGES
    DB -- "embedding" --> VEC[("documents<br/>pgvector")]
    DB -- "đọc (RLS)" --> APP["Mobile"]
    SEED -. "fallback khi DB lỗi lúc build" .-> PAGES
```

1. Nội dung được định nghĩa bằng **Zod schema** trong `packages/shared`; mọi điểm ghi/đọc đều validate.
2. Trang công khai render **tĩnh** → nhanh, và vẫn chạy khi Supabase tạm dừng.
3. Sửa trong CMS → ghi DB → gọi revalidate → cập nhật embedding cho NPC.

## 5. Luồng chat NPC

```mermaid
sequenceDiagram
    participant U as Người dùng
    participant A as /api/chat
    participant R as Upstash
    participant V as pgvector
    participant L as Gemini / Groq
    U->>A: câu hỏi (hoặc JD)
    A->>R: kiểm tra rate limit + cache
    alt vượt giới hạn hoặc có cache
        R-->>A: từ chối / câu trả lời cache
    else
        A->>V: tìm đoạn liên quan
        A->>L: prompt + ngữ cảnh + tools
        alt LLM lỗi / hết quota
            A-->>U: trả lời từ FAQ viết sẵn
        else
            L-->>U: stream câu trả lời + trích nguồn + tool calls
        end
    end
    Note over U: client chạy tool trong danh sách cho phép<br/>(teleport, openProject, downloadCV)
```

## 6. Bảo mật

| Rủi ro | Biện pháp |
|---|---|
| Lộ khóa API | Khóa chỉ ở server (`.env.local`, Vercel env); không có tiền tố `NEXT_PUBLIC_` |
| Ghi trái phép vào DB | RLS trên mọi bảng; chỉ tài khoản có `app_metadata.role = admin` được ghi nội dung |
| Spam form / lạm dụng AI | Honeypot + rate limit theo IP (Upstash) |
| Prompt injection | System prompt giới hạn chủ đề; tool chỉ trong danh sách cho phép; không đưa dữ liệu riêng tư vào ngữ cảnh |
| Lộ thông tin cá nhân | SĐT chỉ có trong CV PDF; analytics không lưu IP thô |

## 7. Ngân sách hiệu năng

| Chỉ số | Mục tiêu |
|---|---|
| Lighthouse Quick View | ≥ 90 mọi hạng mục |
| JS Quick View | Không chứa Three.js |
| Tải lần đầu `/world` | ≤ 5 MB |
| FPS `/world` | ≥ 50 trên laptop phổ thông |
| Mỗi file `.glb` | ≤ 2 MB (sau nén) |

## 8. Quyết định kiến trúc (ADR tóm tắt)

| # | Quyết định | Lý do | Đánh đổi |
|---|---|---|---|
| 1 | Monorepo pnpm + Turborepo | Web, mobile, AI dùng chung schema & types | Cấu hình Expo trong monorepo phức tạp hơn |
| 2 | Next.js thay cho Vite | Một app gánh cả trang, CMS và API serverless; SSG/ISR cho SEO | Nặng hơn Vite; R3F phải là client component |
| 3 | Serverless thay cho server chạy liên tục | Gói miễn phí của server thường "ngủ" → khởi động chậm | Không có WebSocket tự quản → dùng Supabase Realtime |
| 4 | Supabase | Postgres + pgvector + Auth + Storage + Realtime trong một gói miễn phí | Tạm dừng khi không hoạt động → cron keep-alive + trang tĩnh |
| 5 | Seed data dạng code | Sao lưu, review được qua git, fallback khi DB lỗi | Có hai nơi chứa dữ liệu → CMS là nguồn chính sau E02 |
| 6 | Nhiều nhà cung cấp LLM + FAQ | Không phụ thuộc một gói miễn phí | Chất lượng trả lời có thể khác nhau giữa các model |
| 7 | APK thay vì app store | App Store / Google Play có phí | Người dùng iPhone xem qua video demo |
| 8 | CV PDF tạo lúc build từ `cvData` bằng `@react-pdf/renderer` + font Be Vietnam Pro (OFL) | Một nguồn dữ liệu, không lộ SĐT, EN/VI, chữ copy được cho ATS; không chạy server | Bố cục PDF viết riêng (không tái dùng component web); tắt ligature để ATS đọc đúng "fi" |
| 9 | Quyền admin trong RLS dựa vào `app_metadata.role`; `messages`/`events` chỉ server ghi | Postgres không đọc được `ADMIN_EMAIL`; user không tự sửa được `app_metadata`; anon key không vượt được rate limit | Gỡ quyền admin chỉ có hiệu lực khi JWT được làm mới |

Khi có quyết định mới quan trọng, thêm một dòng vào bảng này.
