# Thông tin & tài nguyên cần cấu hình

> ⚠️ **Không bao giờ ghi khóa API, mật khẩu, token vào file này.** Khóa chỉ đặt trong `.env.local` (máy) và biến môi trường trên Vercel/EAS.
> Nếu repo để **public**, mọi thứ trong file này ai cũng đọc được — chỉ điền những gì bạn đồng ý công khai (SĐT nên để trống ở đây).

---

## Phần A — Thông tin nội dung CV

Điền vào form riêng tư **`private/CV_FORM.md`** (thư mục `private/` không bị đưa lên GitHub), rồi gửi Claude: `/add-content Đã điền xong @private/CV_FORM.md`.

---

## Phần B — Tài khoản dịch vụ (đều có gói miễn phí)

| # | Dịch vụ | Dùng cho | Giai đoạn | Đăng ký | Đã tạo |
|---|---|---|---|---|---|
| 1 | GitHub | Mã nguồn, CI/CD (Actions), phát hành APK | 0 | https://github.com | ✅ |
| 2 | Vercel (Hobby) | Host web + API serverless | 1 | https://vercel.com | ☐ |
| 3 | Supabase (Free) | Postgres, pgvector, Auth, Storage, Realtime | 2 | https://supabase.com | ✅ |
| 4 | Upstash Redis | Rate limit, cache | 2 | https://upstash.com | ✅ |
| 5 | Resend | Gửi email từ form liên hệ | 2 | https://resend.com | ✅ |
| 6 | Google AI Studio | Gemini API (LLM chính + embedding) | 5 | https://aistudio.google.com | ☐ |
| 7 | Groq | LLM dự phòng | 5 | https://console.groq.com | ☐ |
| 8 | Expo | Build app mobile (EAS) | 6 | https://expo.dev | ☐ |
| 9 | Sentry *(tuỳ chọn)* | Theo dõi lỗi | 7 | https://sentry.io | ☐ |
| 10 | Umami Cloud *(tuỳ chọn)* | Thống kê truy cập | 7 | https://umami.is | ☐ |

> Giới hạn gói miễn phí thay đổi thường xuyên — kiểm tra trang giá trước khi dùng.
> Nên đăng nhập các dịch vụ bằng tài khoản GitHub để quản lý tập trung.

---

## Phần C — Biến môi trường

Mẫu đầy đủ nằm trong [`.env.example`](.env.example). Cách dùng:
1. Sao chép thành `apps/web/.env.local` (sau Giai đoạn 1) và điền giá trị thật.
2. Thêm các biến tương ứng trên **Vercel → Project → Settings → Environment Variables**.

| Biến | Lấy ở đâu | Phía | Giai đoạn |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL Vercel của bạn | client | 1 |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API | client | 2 |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API | client | 2 |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API | **server — tuyệt mật** | 2 |
| `ADMIN_EMAIL` | Email đăng nhập trang `/admin` | server | 2 |
| `UPSTASH_REDIS_REST_URL` | Upstash → Database → REST API | server | 2 |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash → Database → REST API | server | 2 |
| `RESEND_API_KEY` | Resend → API Keys | server | 2 |
| `CONTACT_TO_EMAIL` | Email nhận tin nhắn liên hệ | server | 2 |
| `REVALIDATE_SECRET` | Tự tạo chuỗi ngẫu nhiên | server | 2 |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Google AI Studio → Get API key | server | 5 |
| `GROQ_API_KEY` | Groq Console → API Keys | server | 5 |
| `EXPO_PUBLIC_API_URL` | URL web (cho app mobile) | mobile | 6 |
| `SENTRY_DSN` | Sentry → Project Settings | server | 7 |

**Secrets trên GitHub Actions** (Settings → Secrets and variables → Actions):
| Secret | Dùng cho |
|---|---|
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | Workflow `keep-alive.yml` gửi truy vấn định kỳ |
| `EXPO_TOKEN` | Build APK tự động (tuỳ chọn) |

Tạo chuỗi ngẫu nhiên cho `REVALIDATE_SECRET`:
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Phần D — Công cụ cài trên máy

| Công cụ | Trạng thái | Ghi chú |
|---|---|---|
| Node.js | ✅ v22.19.0 | |
| Git | ✅ 2.48.1 | Chuyển remote sang SSH |
| pnpm | ☐ | `corepack enable` |
| VS Code + Claude Code | ✅ | |
| Blender | ☐ | https://www.blender.org — dựng đảo, chỉnh model |
| Expo Go (điện thoại) | ☐ | Cài từ CH Play / App Store để chạy thử app |
| Trình duyệt Chrome/Edge | ✅ | DevTools: Performance, Lighthouse |

### Extension VS Code nên cài
| Extension | Lý do |
|---|---|
| ESLint, Prettier | Kiểm tra & format code |
| Tailwind CSS IntelliSense | Gợi ý class Tailwind |
| Markdown Preview Mermaid Support | Xem sơ đồ trong PLAN.md |
| glTF Tools | Xem trước model `.glb` |
| Shader languages support (GLSL) | Tô màu cú pháp shader |
| GitLens | Xem lịch sử git |
| Error Lens | Hiện lỗi ngay trên dòng code |

---

## Phần E — Tài nguyên tham khảo & tài sản miễn phí

### Tài sản 3D, âm thanh (ghi nguồn vào `CREDITS.md`)
| Nguồn | Loại | Giấy phép |
|---|---|---|
| https://kenney.nl/assets | Model low-poly, UI, âm thanh | CC0 |
| https://quaternius.com | Nhân vật, môi trường low-poly | CC0 |
| https://poly.pizza | Model low-poly tổng hợp | Xem từng model (CC0 / CC-BY) |
| https://www.mixamo.com | Animation nhân vật | Miễn phí dùng (cần tài khoản Adobe) |
| https://polyhaven.com | HDRI, texture | CC0 |
| https://freesound.org | Hiệu ứng âm thanh | Xem từng file |

### Tài liệu học
| Chủ đề | Link |
|---|---|
| React Three Fiber | https://r3f.docs.pmnd.rs |
| Drei | https://drei.docs.pmnd.rs |
| Rapier (R3F) | https://github.com/pmndrs/react-three-rapier |
| Three.js | https://threejs.org/docs |
| Next.js | https://nextjs.org/docs |
| Supabase | https://supabase.com/docs |
| pgvector với Supabase | https://supabase.com/docs/guides/ai |
| Vercel AI SDK | https://ai-sdk.dev |
| Expo | https://docs.expo.dev |
| Expo monorepo | https://docs.expo.dev/guides/monorepos |
| Turborepo | https://turborepo.com/docs |
| Zod | https://zod.dev |
| Claude Code | https://docs.claude.com/en/docs/claude-code |
