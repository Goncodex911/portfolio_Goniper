# Hướng dẫn làm việc với Claude Code — Lệnh, phím tắt & prompt mẫu

> Tài liệu tra cứu nhanh cho dự án `portfolio_Goniper`.
> Phím tắt có thể khác đôi chút giữa các phiên bản — gõ `/help` để xem danh sách đúng với bản bạn đang dùng.

---

## 1. Phím tắt trong ô chat Claude Code

| Phím | Tác dụng |
|---|---|
| `Enter` | Gửi tin nhắn |
| `Shift+Enter` | Xuống dòng (không gửi) |
| `Shift+Tab` | Đổi chế độ quyền: **Mặc định → Tự chấp nhận sửa file → Plan mode** |
| `Esc` | Dừng Claude đang làm giữa chừng (không mất lịch sử) |
| `Esc` `Esc` | Quay lại tin nhắn trước để sửa / tua lại (rewind) code và hội thoại |
| `↑` / `↓` | Lấy lại các tin nhắn đã gửi trước đó |
| `Ctrl+C` | Huỷ nội dung đang gõ; nhấn 2 lần để thoát (CLI) |
| `Ctrl+L` | Xoá màn hình terminal (không xoá hội thoại) |
| `Ctrl+R` | Tìm trong lịch sử lệnh đã gõ |
| `Ctrl+V` | Dán ảnh chụp màn hình vào chat (nếu không được, thử `Alt+V`) |
| `Ctrl+B` | Đưa lệnh đang chạy (vd. `pnpm dev`) xuống chạy nền |

### Ký tự đặc biệt đầu tin nhắn
| Ký tự | Tác dụng | Ví dụ |
|---|---|---|
| `/` | Gọi lệnh / skill | `/verify` |
| `@` | Đính kèm file/thư mục vào ngữ cảnh | `@PLAN.md làm giai đoạn 1` |
| `!` | Chạy lệnh shell trực tiếp, kết quả đưa vào chat | `!git status` |

---

## 2. Phím tắt trong VS Code

### Claude Code extension
| Phím | Tác dụng |
|---|---|
| `Ctrl+Esc` | Mở / chuyển focus giữa editor và khung Claude |
| `Alt+K` | Chèn tham chiếu `@file#dòng` của đoạn code đang bôi đen vào chat |
| Bôi đen code | Claude tự nhìn thấy đoạn đang chọn — chỉ cần hỏi "giải thích đoạn này" |

### VS Code chung
| Phím | Tác dụng |
|---|---|
| `Ctrl+P` | Mở nhanh file theo tên |
| `Ctrl+Shift+P` | Command Palette (mọi lệnh của VS Code) |
| `Ctrl+Shift+F` | Tìm kiếm trong toàn dự án |
| `` Ctrl+` `` | Bật/tắt terminal |
| `Ctrl+Shift+V` | Xem trước file Markdown (cài extension *Markdown Preview Mermaid Support* để xem sơ đồ) |
| `Ctrl+B` | Ẩn/hiện thanh bên |
| `Ctrl+\` | Chia đôi màn hình editor |
| `F12` / `Alt+←` | Đi tới định nghĩa / quay lại |
| `F2` | Đổi tên biến/hàm trên toàn dự án |
| `Shift+Alt+F` | Format file |

---

## 3. Lệnh `/` hay dùng

### Lệnh riêng của dự án (trong `.claude/skills/`)
| Lệnh | Khi nào dùng |
|---|---|
| `/add-content` | Dán thông tin CV (dự án, chứng chỉ…) để Claude nhập vào dữ liệu đúng schema, đủ VI + EN |
| `/verify` | Trước khi commit/deploy: lint, typecheck, test, build + kiểm tra lộ khóa API, dung lượng model 3D |

### Lệnh có sẵn
| Lệnh | Tác dụng |
|---|---|
| `/help` | Xem tất cả lệnh và phím tắt |
| `/clear` | Bắt đầu hội thoại mới (dùng khi chuyển sang việc khác hẳn) |
| `/compact` | Tóm tắt hội thoại để giải phóng bộ nhớ ngữ cảnh khi chat đã dài |
| `/context` | Xem ngữ cảnh đang dùng bao nhiêu |
| `/resume` | Mở lại một hội thoại cũ |
| `/rewind` | Tua lại code + hội thoại về một thời điểm trước |
| `/model` | Đổi model |
| `/init` | Quét code và bổ sung `CLAUDE.md` (chạy lại khi dự án đã có code) |
| `/memory` | Xem / sửa `CLAUDE.md` và bộ nhớ của Claude |
| `/permissions` | Xem / sửa quyền cho phép lệnh |
| `/code-review` | Rà lỗi trong phần code vừa thay đổi |
| `/security-review` | Rà soát bảo mật thay đổi trên nhánh hiện tại |
| `/simplify` | Dọn dẹp, làm gọn code vừa viết |
| `/mcp` | Quản lý kết nối MCP (vd. Supabase sau này) |
| `/doctor` | Kiểm tra cài đặt Claude Code có lỗi không |

### Khởi chạy từ terminal (CLI)
```powershell
claude                      # mở phiên mới trong thư mục hiện tại
claude -c                   # tiếp tục hội thoại gần nhất
claude -r                   # chọn hội thoại cũ để tiếp tục
claude --permission-mode plan   # mở thẳng ở Plan mode
```

---

## 4. Quy trình làm việc khuyên dùng

1. **Mở đầu mỗi buổi:** "Đọc @PLAN.md, cho tôi biết đang ở giai đoạn nào và việc tiếp theo là gì."
2. **Việc lớn → bật Plan mode** (`Shift+Tab` đến khi thấy *plan mode*) → duyệt kế hoạch → mới cho sửa code.
3. **Việc nhỏ, đã rõ → chế độ tự chấp nhận sửa file** để làm nhanh.
4. **Mỗi tính năng xong →** `/verify` → `/code-review` → yêu cầu commit.
5. **Chuyển sang việc khác hẳn →** `/clear` (tránh ngữ cảnh cũ làm nhiễu).
6. **Chat quá dài →** `/compact`.
7. **Claude làm sai hướng →** `Esc` để dừng, hoặc `Esc Esc` / `/rewind` để quay lại.

---

## 5. Prompt mẫu theo giai đoạn

> Mẹo viết prompt: **nêu mục tiêu + phạm vi + tiêu chí hoàn thành**, đính kèm file bằng `@`, và nói rõ điều *không* được làm.

### Giai đoạn 0 — Chuẩn bị
```
Hướng dẫn tôi từng bước tạo SSH key và kết nối thư mục này với repo
Goncodex911/portfolio_Goniper theo Giai đoạn 0 trong @PLAN.md. Chạy lệnh kiểm tra giúp tôi.
```

### Giai đoạn 1 — MVP Quick View
```
Bật Plan mode. Làm Giai đoạn 1 trong @PLAN.md: khởi tạo monorepo pnpm + Turborepo,
apps/web (Next.js + Tailwind), packages/shared với Zod schema cho 8 loại nội dung.
Chưa làm Quick View, chỉ dựng khung và đảm bảo `pnpm build` chạy được.
```
```
/add-content Đây là thông tin dự án của tôi: ...
```
```
Làm trang Quick View hiển thị đủ 9 mục từ seed data, responsive, dark/light,
có nút tải CV. Không import three.js. Xong thì chạy /verify.
```

### Giai đoạn 2 — Backend + CMS
```
Tạo migration Supabase cho các bảng nội dung theo schema trong packages/shared,
bật RLS: public chỉ đọc, chỉ user admin được ghi. Viết script seed từ packages/shared.
```

### Giai đoạn 3–4 — Thế giới 3D
```
Tạo route /world với React Three Fiber: một mặt đất tạm, nhân vật hình capsule
điều khiển bằng WASD + joystick ảo trên mobile, camera bám theo, va chạm bằng Rapier.
Mục tiêu ≥ 50 FPS. Giải thích ngắn cách hoạt động để tôi hiểu được code.
```
```
Thêm khu vực "Thư viện" (Học vấn): vùng sensor, khi nhân vật bước vào thì mở
panel timeline đọc dữ liệu từ DB. Viết theo cách để các khu khác tái sử dụng được.
```

### Giai đoạn 5 — NPC AI
```
Thiết kế /api/chat cho NPC: RAG trên pgvector, streaming, function calling
teleport(zone) và openProject(id), rate limit Upstash 10 câu/giờ/IP,
fallback Gemini → Groq → FAQ. Trình bày kế hoạch trước khi viết code.
```

### Giai đoạn 6 — Mobile
```
Tạo apps/mobile bằng Expo + Expo Router trong monorepo, dùng chung packages/shared.
Màn hình đầu tiên: Hồ sơ. Đảm bảo Metro resolve được package trong workspace.
```

### Prompt tiện ích
| Mục đích | Prompt |
|---|---|
| Hiểu code | "Giải thích @apps/web/game/Player.tsx cho người mới học R3F" |
| Sửa lỗi | "`pnpm build` báo lỗi sau: <dán lỗi>. Tìm nguyên nhân gốc, đừng chỉ che lỗi." |
| Học để phỏng vấn | "Nếu nhà tuyển dụng hỏi về kiến trúc RAG trong dự án này, tôi nên trả lời thế nào?" |
| Cập nhật tiến độ | "Đánh dấu [x] các mục đã xong trong @PLAN.md" |
| Commit | "Commit các thay đổi với message theo Conventional Commits" |
| README | "Viết README cho repo: GIF demo, sơ đồ kiến trúc, quyết định kỹ thuật, cách chạy" |

---

## 6. Lệnh dự án (terminal)

### Git
```powershell
git status                       # xem thay đổi
git add . ; git commit -m "feat: ..."
git push                         # đẩy lên GitHub
git switch -c feat/quick-view    # tạo nhánh mới cho tính năng
git log --oneline -10            # 10 commit gần nhất
```

### pnpm / monorepo (sau Giai đoạn 1)
```powershell
corepack enable                  # bật pnpm (chạy 1 lần)
pnpm install
pnpm dev                         # chạy tất cả app
pnpm --filter web dev            # chỉ chạy web
pnpm --filter web add three      # cài package cho riêng app web
pnpm lint ; pnpm typecheck ; pnpm test ; pnpm build
```

### Supabase CLI
```powershell
npx supabase login
npx supabase init
npx supabase link --project-ref <project-ref>
npx supabase migration new <ten_migration>
npx supabase db push             # đẩy migration lên DB
npx supabase gen types typescript --linked > packages/shared/src/db.types.ts
```

### Vercel CLI
```powershell
npx vercel link                  # liên kết thư mục với project Vercel
npx vercel env pull apps/web/.env.local   # tải biến môi trường về máy
npx vercel                       # deploy bản preview
```

### Expo / EAS (Giai đoạn 6)
```powershell
pnpm --filter mobile start       # chạy app, quét QR bằng Expo Go
npx eas login
npx eas build -p android --profile preview   # build file APK
```

### Tối ưu model 3D
```powershell
npx @gltf-transform/cli optimize input.glb output.glb --compress draco --texture-compress webp
```
