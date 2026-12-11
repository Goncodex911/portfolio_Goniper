---
id: E01
title: "Monorepo & MVP Quick View"
phase: 1
status: in-progress # todo | in-progress | done
---

# E01 · Monorepo & MVP Quick View

**Giai đoạn:** 1 trong [PLAN.md](../../PLAN.md) · **Chứng minh năng lực:** Frontend · Fullstack nền tảng

## Mục tiêu
Có trang portfolio 2D đầy đủ 9 mục, deploy trên Vercel, dùng được ngay để nộp hồ sơ.

## Phạm vi
**Trong phạm vi**
- Monorepo pnpm + Turborepo
- Next.js + Tailwind + shadcn/ui
- Zod schema + seed data
- Quick View 9 mục, i18n, SEO, tải CV
- CI + deploy

**Ngoài phạm vi**
- Database (E02)
- Thế giới 3D (E03)

## Stories
| Trạng thái | ID | Story | Ưu tiên | Ước lượng | Phụ thuộc |
|---|---|---|---|---|---|
| ✅ | E01-S01 | [Khởi tạo monorepo pnpm + Turborepo](../stories/E01/E01-S01-khoi-tao-monorepo.md) | Must | M | E00-S02 |
| ✅ | E01-S02 | [Khởi tạo apps/web: Next.js + Tailwind + shadcn/ui](../stories/E01/E01-S02-khoi-tao-web-shadcn.md) | Must | M | E01-S01 |
| ✅ | E01-S03 | [Zod schema cho nội dung CV](../stories/E01/E01-S03-zod-schema-noi-dung.md) | Must | M | E01-S01 |
| ✅ | E01-S04 | [Nhập seed data VI/EN](../stories/E01/E01-S04-seed-data.md) | Must | M | E01-S03, E00-S01 |
| ✅ | E01-S05 | [Đa ngôn ngữ VI/EN](../stories/E01/E01-S05-i18n.md) | Must | S | E01-S02 |
| ⬜ | E01-S06 | [Màn hình chọn chế độ](../stories/E01/E01-S06-man-hinh-chon-che-do.md) | Must | S | E01-S02 |
| ⬜ | E01-S07 | [Quick View: Hồ sơ & About me](../stories/E01/E01-S07-qv-ho-so-about.md) | Must | S | E01-S04 |
| ⬜ | E01-S08 | [Quick View: Học vấn & Kinh nghiệm](../stories/E01/E01-S08-qv-hoc-van-kinh-nghiem.md) | Must | S | E01-S04 |
| ⬜ | E01-S09 | [Quick View: Dự án](../stories/E01/E01-S09-qv-du-an.md) | Must | M | E01-S04 |
| ⬜ | E01-S10 | [Quick View: Kỹ năng, Ngoại ngữ, Chứng chỉ, Giải thưởng](../stories/E01/E01-S10-qv-ky-nang-ngoai-ngu-cc-giai.md) | Must | M | E01-S04 |
| ⬜ | E01-S11 | [Nút tải CV & dark/light mode](../stories/E01/E01-S11-tai-cv-theme.md) | Must | S | E01-S07 |
| ⬜ | E01-S12 | [SEO & chia sẻ mạng xã hội](../stories/E01/E01-S12-seo.md) | Must | S | E01-S07 |
| ⬜ | E01-S13 | [CI GitHub Actions + nền tảng test](../stories/E01/E01-S13-ci-test.md) | Must | M | E01-S01 |
| ⬜ | E01-S14 | [Deploy Vercel & kiểm tra Lighthouse](../stories/E01/E01-S14-deploy-vercel.md) | Must | S | E01-S11, E01-S12, E01-S13 |

Trạng thái: ⬜ todo · 🟨 in-progress · ✅ done

## Định nghĩa hoàn thành (Epic)
- [ ] Link Vercel gửi được cho nhà tuyển dụng
- [ ] Lighthouse ≥ 90 mọi hạng mục
- [ ] CI xanh trên `main`
- [ ] Toàn bộ story **Must** đã xong
- [ ] Đã deploy và kiểm tra trên bản production
