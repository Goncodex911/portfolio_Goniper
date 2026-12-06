# Thông tin & tài nguyên cần cấu hình

> ⚠️ **Không bao giờ ghi khóa API, mật khẩu, token vào file này.** Khóa chỉ đặt trong `.env.local` (máy) và biến môi trường trên Vercel/EAS.
> Nếu repo để **public**, mọi thứ trong file này ai cũng đọc được — chỉ điền những gì bạn đồng ý công khai (SĐT nên để trống ở đây).

---

## Phần A — Thông tin nội dung CV (điền vào)

Sau khi điền, gửi cho Claude kèm lệnh `/add-content` để nhập vào dữ liệu. Viết tiếng Việt hoặc tiếng Anh đều được, Claude sẽ dịch bản còn lại để bạn duyệt.

### A1. Thông tin cá nhân
| Trường | Giá trị | Công khai trên web? |
|---|---|---|
| Họ tên đầy đủ | | ✅ |
| Biệt danh hiển thị | Gon | ✅ |
| Năm sinh / tuổi | | ☐ |
| Số điện thoại | *(chỉ ghi trong CV PDF)* | ☐ |
| Email liên hệ | | ✅ |
| GitHub | https://github.com/Goncodex911 | ✅ |
| LinkedIn | | ✅ |
| Địa điểm | Đà Nẵng, Việt Nam | ✅ |
| Vị trí mong muốn | Fullstack / Mobile / AI Developer | ✅ |
| Ảnh đại diện | `assets/avatar.webp` | ✅ |
| File CV PDF | `assets/cv-vi.pdf`, `assets/cv-en.pdf` | ✅ |

### A2. About me (3–5 câu)
```
Tôi là ... Hiện tôi ... Tôi đam mê ... Mục tiêu của tôi là ...
```

### A3. Học vấn
| Trường | Ngành | Thời gian | GPA / thành tích | Ghi chú |
|---|---|---|---|---|
| | | | | |

### A4. Kinh nghiệm làm việc
| Công ty | Vị trí | Thời gian | Công việc chính & kết quả (có số liệu) | Công nghệ |
|---|---|---|---|---|
| | | | | |

### A5. Dự án (chọn 4–6, phủ cả 3 hướng)
Sao chép khối này cho mỗi dự án:
```
Tên dự án:
Vùng trên bản đồ: fullstack | mobile | ai
Thời gian:            Quy mô nhóm / vai trò của tôi:
Bài toán:
Giải pháp & công nghệ:
Kết quả (số liệu: người dùng, hiệu năng, điểm…):
GitHub:               Demo:
Ảnh / video: assets/projects/<ten-du-an>/
```
Ứng viên: `ApartmentSaleDN`, `PickMe3DPlatform`, `ProjectManagement`, `WorkingSpace`, `FPT_Student`, …

### A6. Kỹ năng
| Nhóm | Kỹ năng (mức 1–5) |
|---|---|
| Fullstack | |
| Mobile | |
| AI | |
| Tools / DevOps | |
| Kỹ năng mềm | |

### A7. Ngoại ngữ
| Ngôn ngữ | Trình độ | Chứng chỉ / điểm |
|---|---|---|
| | | |

### A8. Chứng chỉ
| Tên | Tổ chức cấp | Ngày | Link xác minh |
|---|---|---|---|
| | | | |

### A9. Giải thưởng
| Tên giải | Đơn vị tổ chức | Năm | Mô tả ngắn |
|---|---|---|---|
| | | | |

---

## Phần B — Tài khoản dịch vụ (đều có gói miễn phí)

| # | Dịch vụ | Dùng cho | Giai đoạn | Đăng ký | Đã tạo |
|---|---|---|---|---|---|
| 1 | GitHub | Mã nguồn, CI/CD (Actions), phát hành APK | 0 | https://github.com | ✅ |
| 2 | Vercel (Hobby) | Host web + API serverless | 1 | https://vercel.com | ☐ |
| 3 | Supabase (Free) | Postgres, pgvector, Auth, Storage, Realtime | 2 | https://supabase.com | ☐ |
| 4 | Upstash Redis | Rate limit, cache | 2 | https://upstash.com | ☐ |
| 5 | Resend | Gửi email từ form liên hệ | 2 | https://resend.com | ☐ |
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
