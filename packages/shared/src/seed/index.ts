import { cv, type Cv } from "../schema";

// Source: CVProfile_HieuThuan.pdf (owner's reference CV, 2026-12). Vietnamese text translated by Claude, pending owner review.
const data: Cv = {
  profile: {
    fullName: "Nguyễn Lương Hiếu Thuận",
    nickname: "Gon",
    headline: {
      en: "Full-stack & Mobile Developer building web, mobile and AI-powered products",
      vi: "Lập trình viên Full-stack & Mobile, xây dựng sản phẩm web, mobile và ứng dụng AI",
    },
    roles: ["Fullstack Developer", "Mobile Developer", "AI Developer"],
    location: { en: "Da Nang, Vietnam", vi: "Đà Nẵng, Việt Nam" },
    email: "nguyenhieuthuan0301qb@gmail.com",
    links: {
      github: "https://github.com/Goncodex911",
      linkedin: "https://vn.linkedin.com/in/dvri",
    },
    avatar: "/images/avatar.webp",
    about: {
      en: "Full-stack Software Developer with a background in Software Engineering (FPT University) and hands-on experience in Web and Mobile development. Proven ability to build end-to-end applications — from RESTful APIs and databases to responsive UIs — through practical projects. Adaptable and eager to learn, looking to contribute clean, scalable code to impactful software products.",
      vi: "Lập trình viên Full-stack, học ngành Kỹ thuật phần mềm tại Đại học FPT, có kinh nghiệm thực tế về phát triển Web và Mobile. Đã xây dựng các ứng dụng hoàn chỉnh — từ RESTful API, cơ sở dữ liệu đến giao diện responsive — qua nhiều dự án thực tế. Thích nghi nhanh, ham học hỏi và mong muốn đóng góp mã nguồn sạch, dễ mở rộng cho những sản phẩm phần mềm có giá trị.",
    },
  },

  education: [
    {
      id: "fpt-university",
      school: { en: "FPT University", vi: "Đại học FPT" },
      url: "https://daihoc.fpt.edu.vn/da-nang/",
      degree: { en: "Bachelor's Degree", vi: "Cử nhân" },
      field: { en: "Software Engineering", vi: "Kỹ thuật phần mềm" },
      location: { en: "Da Nang", vi: "Đà Nẵng" },
      start: "2023-11",
      end: null,
    },
  ],

  experience: [
    {
      id: "fpt-software",
      company: "FPT Software",
      url: "https://career.fpt-software.com/",
      role: { en: "Java Full-stack Developer Intern", vi: "Thực tập sinh Java Full-stack" },
      type: "internship",
      location: { en: "Da Nang", vi: "Đà Nẵng" },
      start: "2025-11",
      end: "2026-06",
      summary: {
        en: "Built end-to-end web applications with Java Spring Boot, Node.js and ReactJS, with a strong focus on OOP and database design.",
        vi: "Xây dựng ứng dụng web hoàn chỉnh với Java Spring Boot, Node.js và ReactJS, chú trọng lập trình hướng đối tượng và thiết kế cơ sở dữ liệu.",
      },
      highlights: [],
      tech: ["Java", "Spring Boot", "Node.js", "ReactJS"],
    },
    {
      id: "braly",
      company: "Braly",
      url: "https://bralyvn.com/",
      role: { en: "iOS Developer Intern", vi: "Thực tập sinh iOS Developer" },
      type: "internship",
      location: { en: "Da Nang", vi: "Đà Nẵng" },
      start: "2025-12",
      end: "2026-05",
      summary: {
        en: "Developed native iOS features in Swift and collaborated in an agile product team to deliver clean, scalable software.",
        vi: "Phát triển tính năng iOS native bằng Swift, làm việc trong nhóm sản phẩm theo Agile để bàn giao phần mềm sạch, dễ mở rộng.",
      },
      highlights: [],
      tech: ["Swift", "iOS"],
    },
  ],

  projects: [
    {
      id: "pickme3d",
      name: "PickMe3D",
      subtitle: {
        en: "Full-Stack Presentation & Design Platform",
        vi: "Nền tảng thiết kế & trình chiếu Full-Stack",
      },
      summary: {
        en: "A platform that converts 2D residential floor plans into 3D models using AI, with a built-in presentation editor.",
        vi: "Nền tảng chuyển bản vẽ mặt bằng nhà ở 2D thành mô hình 3D bằng AI, tích hợp sẵn công cụ trình chiếu.",
      },
      zone: "ai",
      kind: "team",
      teamSize: 6,
      role: {
        en: "Team Leader, AI & Full-Stack Developer",
        vi: "Trưởng nhóm, AI & Full-Stack Developer",
      },
      start: "2026-09",
      end: "2026-12",
      highlights: [
        {
          en: "Led a team of 6 developers, covering system architecture, task planning and code reviews.",
          vi: "Dẫn dắt nhóm 6 lập trình viên: kiến trúc hệ thống, lập kế hoạch công việc và code review.",
        },
        {
          en: "Developed an AI model that generates 3D house models from 2D architectural drawings, built with YOLOv8-Pose and Gemini and trained on a dataset of 2D floor plans.",
          vi: "Phát triển model AI sinh mô hình nhà 3D từ bản vẽ kiến trúc 2D, dùng YOLOv8-Pose và Gemini, huấn luyện trên tập dữ liệu bản vẽ 2D.",
        },
        {
          en: "Exposed the AI pipeline through a Node.js/Express REST API backed by MongoDB Atlas (Mongoose), with a Next.js and Tailwind CSS frontend in a monorepo.",
          vi: "Đưa pipeline AI ra REST API Node.js/Express dùng MongoDB Atlas (Mongoose), frontend Next.js và Tailwind CSS trong kiến trúc monorepo.",
        },
        {
          en: "Integrated the open-source slide editor PPTist so users can build presentations around their 3D designs, shipped together with the main app by an automated build pipeline.",
          vi: "Tích hợp trình soạn slide mã nguồn mở PPTist để người dùng dựng bài trình chiếu quanh thiết kế 3D, đóng gói cùng ứng dụng chính bằng pipeline build tự động.",
        },
        {
          en: "Implemented subscription payments with payOS, including a mock checkout mode for local development and plan upgrades granted only after signature-verified webhooks.",
          vi: "Triển khai thanh toán gói thuê bao với payOS: chế độ thanh toán giả lập khi phát triển, chỉ nâng cấp gói sau khi webhook được xác thực chữ ký.",
        },
      ],
      results: [],
      tech: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "MongoDB Atlas",
        "Mongoose",
        "payOS",
        "YOLOv8-Pose",
        "Gemini",
      ],
      links: { github: "https://github.com/Goncodex911/PickMe3DPlatform" },
      images: [],
      featured: true,
    },
    {
      id: "apartment-dn",
      name: "ApartmentDN",
      subtitle: {
        en: "Rental Apartment Inventory Platform",
        vi: "Nền tảng quản lý kho căn hộ cho thuê",
      },
      summary: {
        en: "A full-stack PWA for managing rental apartment inventory in Da Nang, with multi-channel listing ingestion and natural-language search.",
        vi: "PWA full-stack quản lý kho căn hộ cho thuê tại Đà Nẵng, nhập tin từ nhiều kênh và tìm kiếm bằng ngôn ngữ tự nhiên.",
      },
      zone: "fullstack",
      kind: "personal",
      role: { en: "Full-Stack Developer", vi: "Full-Stack Developer" },
      start: "2026-10",
      end: null,
      highlights: [
        {
          en: "Independently designed, built and deployed the whole platform: architecture, REST API, database design, frontend and Docker-based deployment.",
          vi: "Tự thiết kế, xây dựng và triển khai toàn bộ nền tảng: kiến trúc, REST API, thiết kế cơ sở dữ liệu, frontend và triển khai bằng Docker.",
        },
        {
          en: "Implemented role-based access control (Admin, Manager, Collaborator) with landlord data masking, JWT authentication with refresh-token rotation and AES-256-GCM encryption for sensitive data.",
          vi: "Phân quyền theo vai trò (Admin, Manager, Collaborator) có che dữ liệu chủ nhà, xác thực JWT với xoay vòng refresh token và mã hóa AES-256-GCM cho dữ liệu nhạy cảm.",
        },
        {
          en: "Integrated the Google Gemini API to parse Vietnamese and English listings into structured data and to power natural-language search on MongoDB Atlas Search.",
          vi: "Tích hợp Google Gemini API để chuyển tin đăng tiếng Việt và tiếng Anh thành dữ liệu có cấu trúc, và hỗ trợ tìm kiếm bằng ngôn ngữ tự nhiên trên MongoDB Atlas Search.",
        },
        {
          en: "Designed a three-layer duplicate-detection pipeline combining normalized phone and street matching, price and room-type similarity, and perceptual image hashing (pHash/dHash).",
          vi: "Thiết kế pipeline phát hiện tin trùng 3 lớp: so khớp số điện thoại và tên đường đã chuẩn hóa, độ tương đồng giá và loại phòng, và hash ảnh theo cảm nhận (pHash/dHash).",
        },
        {
          en: "Built multi-channel listing ingestion (Chrome extension, webhooks, Telegram bot and MTProto userbot) with real-time updates via Server-Sent Events.",
          vi: "Xây dựng kênh nhập tin đa nguồn (Chrome extension, webhook, Telegram bot và MTProto userbot), cập nhật thời gian thực qua Server-Sent Events.",
        },
        {
          en: "Developed an interactive Leaflet map, a bilingual public listing page with an AI chat assistant, a Kanban-style mini-CRM and an admin dashboard with audit logs.",
          vi: "Phát triển bản đồ Leaflet tương tác, trang tin công khai song ngữ có trợ lý AI chat, mini-CRM dạng Kanban và dashboard quản trị có nhật ký kiểm toán.",
        },
      ],
      results: [],
      tech: [
        "Node.js",
        "TypeScript",
        "Express",
        "MongoDB",
        "React",
        "Vite",
        "Tailwind CSS",
        "Docker",
        "Render",
        "Netlify",
        "Gemini",
      ],
      links: { demo: "https://apartmentsaledn.pages.dev/" },
      images: [],
      featured: true,
    },
    {
      id: "fpt-student",
      name: "FPT Student",
      subtitle: {
        en: "University Management Mobile App",
        vi: "Ứng dụng mobile quản lý học tập",
      },
      summary: {
        en: "A cross-platform React Native app for students to view their weekly timetable, exam schedule and profile, inspired by the myFAP portal.",
        vi: "Ứng dụng React Native đa nền tảng giúp sinh viên xem thời khóa biểu tuần, lịch thi và hồ sơ cá nhân, giao diện lấy cảm hứng từ cổng myFAP.",
      },
      zone: "mobile",
      kind: "personal",
      role: { en: "Mobile Developer", vi: "Mobile Developer" },
      start: "2026-04",
      end: "2026-08",
      highlights: [
        {
          en: "Built a weekly timetable with semester and week filters, and attendance status badges (Attended, Absent, Not Yet) for each class slot.",
          vi: "Xây dựng thời khóa biểu tuần có lọc theo học kỳ và tuần, kèm nhãn trạng thái điểm danh (Attended, Absent, Not Yet) cho từng tiết học.",
        },
        {
          en: "Implemented per-student authentication with React Context API, so each account sees its own data.",
          vi: "Xác thực theo từng sinh viên bằng React Context API, mỗi tài khoản chỉ thấy dữ liệu của mình.",
        },
        {
          en: "Set up navigation with React Navigation (stack and bottom tabs), and built a home dashboard, a profile screen with a personal QR code, dark mode and notification toggles.",
          vi: "Thiết lập điều hướng bằng React Navigation (stack và bottom tabs), xây dựng dashboard, màn hình hồ sơ có mã QR cá nhân, chế độ tối và bật/tắt thông báo.",
        },
        {
          en: "Structured the project into context, data, navigation, screens and utils layers, with a centralized theme for consistent branding.",
          vi: "Tổ chức dự án theo các lớp context, data, navigation, screens và utils, với theme tập trung để giao diện nhất quán.",
        },
      ],
      results: [],
      tech: ["React Native", "Expo", "React Navigation", "React Context API", "JavaScript"],
      links: { github: "https://github.com/Goncodex911/FPT_Student" },
      images: [],
      featured: false,
    },
    {
      id: "joblink",
      name: "JobLink",
      subtitle: { en: "Online Recruitment Platform", vi: "Nền tảng tuyển dụng trực tuyến" },
      summary: {
        en: "A recruitment web platform connecting employers and job seekers.",
        vi: "Nền tảng web tuyển dụng kết nối nhà tuyển dụng và người tìm việc.",
      },
      zone: "fullstack",
      kind: "team",
      role: { en: "Full-Stack Developer", vi: "Full-Stack Developer" },
      start: "2025-09",
      end: "2025-12",
      highlights: [
        {
          en: "Built RESTful features for employers to post and manage job listings and review applications, and for candidates to search and filter jobs, create profiles and apply online.",
          vi: "Xây dựng các chức năng REST cho nhà tuyển dụng (đăng, quản lý tin tuyển dụng, duyệt hồ sơ) và cho ứng viên (tìm kiếm, lọc việc làm, tạo hồ sơ, ứng tuyển trực tuyến).",
        },
        {
          en: "Designed the MySQL database and implemented data access with Spring Data JPA.",
          vi: "Thiết kế cơ sở dữ liệu MySQL và truy cập dữ liệu bằng Spring Data JPA.",
        },
        {
          en: "Implemented authentication and role-based authorization (Employer / Candidate / Admin) using Spring Security.",
          vi: "Triển khai xác thực và phân quyền theo vai trò (Employer / Candidate / Admin) bằng Spring Security.",
        },
        {
          en: "Built a responsive user interface with Tailwind CSS, using JavaScript for dynamic pages.",
          vi: "Xây dựng giao diện responsive bằng Tailwind CSS, dùng JavaScript cho các trang động.",
        },
      ],
      results: [],
      tech: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "Spring Data JPA",
        "MySQL",
        "HTML",
        "CSS",
        "Tailwind CSS",
      ],
      links: { github: "https://github.com/linhpttit/JobLink-SWP391" },
      images: [],
      featured: false,
    },
  ],

  skills: [
    {
      name: "JavaScript",
      category: "language",
      projects: ["apartment-dn", "pickme3d", "fpt-student", "joblink"],
    },
    { name: "TypeScript", category: "language", projects: ["apartment-dn"] },
    { name: "Java", category: "language", projects: ["joblink"] },
    { name: "Swift", category: "language", projects: [] },
    { name: "HTML5 / CSS3", category: "language", projects: ["joblink"] },

    { name: "React", category: "frontend", projects: ["apartment-dn", "pickme3d"] },
    { name: "Next.js (App Router)", category: "frontend", projects: ["pickme3d"] },
    { name: "Vite", category: "frontend", projects: ["apartment-dn"] },
    {
      name: "Tailwind CSS",
      category: "frontend",
      projects: ["apartment-dn", "pickme3d", "joblink"],
    },
    { name: "shadcn/ui", category: "frontend", projects: [] },
    { name: "React Router", category: "frontend", projects: [] },
    { name: "Leaflet", category: "frontend", projects: ["apartment-dn"] },
    { name: "PWA", category: "frontend", projects: ["apartment-dn"] },

    { name: "Node.js", category: "backend", projects: ["apartment-dn", "pickme3d"] },
    { name: "Express.js", category: "backend", projects: ["apartment-dn", "pickme3d"] },
    { name: "Java Spring Boot", category: "backend", projects: ["joblink"] },
    {
      name: "RESTful API design",
      category: "backend",
      projects: ["apartment-dn", "pickme3d", "joblink"],
    },
    { name: "JWT authentication", category: "backend", projects: ["apartment-dn"] },
    {
      name: "Role-based access control",
      category: "backend",
      projects: ["apartment-dn", "joblink"],
    },
    { name: "Server-Sent Events", category: "backend", projects: ["apartment-dn"] },
    { name: "Webhooks", category: "backend", projects: ["apartment-dn", "pickme3d"] },

    {
      name: "MongoDB (Atlas, Mongoose, Atlas Search)",
      category: "database",
      projects: ["apartment-dn", "pickme3d"],
    },
    { name: "MySQL", category: "database", projects: ["joblink"] },
    { name: "PostgreSQL", category: "database", projects: [] },
    { name: "Redis", category: "database", projects: [] },
    { name: "SQLite", category: "database", projects: [] },

    { name: "iOS (Swift)", category: "mobile", projects: [] },
    { name: "React Native", category: "mobile", projects: ["fpt-student"] },
    { name: "Expo", category: "mobile", projects: ["fpt-student"] },
    { name: "React Navigation", category: "mobile", projects: ["fpt-student"] },
    { name: "Context API", category: "mobile", projects: ["fpt-student"] },

    { name: "Training AI models (2D-to-3D generation)", category: "ai", projects: ["pickme3d"] },
    { name: "Google Gemini API", category: "ai", projects: ["apartment-dn", "pickme3d"] },
    { name: "Perceptual image hashing", category: "ai", projects: ["apartment-dn"] },

    { name: "Docker / Docker Compose", category: "devops", projects: ["apartment-dn"] },
    { name: "Nginx", category: "devops", projects: [] },
    {
      name: "Vercel, Render, Netlify, Cloudflare Pages",
      category: "devops",
      projects: ["apartment-dn"],
    },

    { name: "payOS", category: "integration", projects: ["pickme3d"] },
    {
      name: "Telegram Bot API / MTProto (GramJS)",
      category: "integration",
      projects: ["apartment-dn"],
    },
    { name: "Cloudinary", category: "integration", projects: [] },
    { name: "Google Maps / OpenStreetMap", category: "integration", projects: ["apartment-dn"] },

    { name: "Git / GitHub", category: "tools", projects: [] },
    { name: "Vitest", category: "tools", projects: [] },
    {
      name: "Monorepo & layered architecture",
      category: "tools",
      projects: ["pickme3d", "fpt-student"],
    },

    { name: "Team leadership", category: "soft", projects: ["pickme3d"] },
    { name: "Code review", category: "soft", projects: ["pickme3d"] },
  ],

  languages: [
    { name: { en: "Vietnamese", vi: "Tiếng Việt" }, level: { en: "Native", vi: "Bản ngữ" } },
    {
      name: { en: "English", vi: "Tiếng Anh" },
      level: {
        en: "Upper-Intermediate — working proficiency for technical reading and writing",
        vi: "Trung cao cấp — đọc và viết tài liệu kỹ thuật thành thạo",
      },
    },
    {
      name: { en: "Japanese", vi: "Tiếng Nhật" },
      level: {
        en: "Basic — reads and writes Hiragana, Katakana and basic Kanji",
        vi: "Cơ bản — đọc, viết Hiragana, Katakana và Kanji cơ bản",
      },
    },
  ],

  certificates: [
    {
      id: "udemy-fullstack-bootcamp",
      name: "The Complete Full-Stack Web Development Bootcamp",
      issuer: "Udemy",
      date: "2026-10",
      url: "https://ude.my/UC-1773ca9d-5c24-40d2-a7fb-f8db43b1dbce",
      zone: "fullstack",
    },
    {
      id: "udemy-java-spring-boot",
      name: "ALL IN ONE! Java + Spring Boot, Spring MVC and Hibernate",
      issuer: "Udemy",
      date: "2026-10",
      url: "https://ude.my/UC-7b8b0ebd-d80c-48ef-9d38-2f8036a2d816",
      zone: "fullstack",
    },
    {
      id: "coursera-ethical-emerging-tech",
      name: "CertNexus Certified Ethical Emerging Technologist",
      issuer: "CertNexus · Coursera",
      date: "2026-10",
      url: "https://coursera.org/verify/professional-cert/GIRD2BX25OCG",
      zone: "ai",
    },
    {
      id: "coursera-project-management",
      name: "Project Management Principles and Practices",
      issuer: "University of California, Irvine · Coursera",
      date: "2026-06",
      url: "https://coursera.org/verify/specialization/SEENLRIXYC02",
      zone: "general",
    },
    {
      id: "coursera-ux-research-design",
      name: "User Experience Research and Design",
      issuer: "University of Michigan · Coursera",
      date: "2025-12",
      url: "https://coursera.org/verify/specialization/GG0M6L6B7VCO",
      zone: "fullstack",
    },
    {
      id: "coursera-sdlc",
      name: "Software Development Lifecycle",
      issuer: "Coursera",
      date: "2025-05",
      url: "https://coursera.org/verify/specialization/13VYUIZVMOB5",
      zone: "general",
    },
    {
      id: "coursera-web-design",
      name: "Web Design for Everybody: Basics of Web Development & Coding",
      issuer: "University of Michigan · Coursera",
      date: "2025-04",
      url: "https://coursera.org/verify/specialization/FB80Q911R48R",
      zone: "fullstack",
    },
    {
      id: "coursera-academic-skills",
      name: "Academic Skills for University Success",
      issuer: "The University of Sydney · Coursera",
      date: "2024-05",
      url: "https://coursera.org/verify/specialization/7JF7NJMD7WJH",
      zone: "general",
    },
    {
      id: "fptu-digital-ecosystem",
      name: "Digital Ecosystem: From Governance to Business",
      issuer: "FPT University · Coursera",
      zone: "general",
    },
    {
      id: "fptu-digital-transformation",
      name: "Key Activities of Digital Transformation",
      issuer: "FPT University · Coursera",
      zone: "general",
    },
  ],

  awards: [
    {
      id: "ai-for-impact-2026",
      title: { en: "First Prize", vi: "Giải Nhất" },
      event: "AI for Impact 2026 — Agentic Innovation Challenge",
      category: { en: "Algorithmic Thinking Round", vi: "Vòng thi Tư duy Thuật toán" },
      organizer: { en: "FPT University", vi: "Đại học FPT" },
      date: "2026-10",
      description: {
        en: "First prize with a team project at FPT University's AI for Impact 2026 competition.",
        vi: "Giải Nhất với dự án nhóm tại cuộc thi AI for Impact 2026 của Đại học FPT.",
      },
      url: "https://www.facebook.com/share/p/14yv4i3L6xc/",
      image: "/images/awards/ai-for-impact-2026.webp",
    },
  ],
};

/** Validated CV content. Throws at import time if the seed data breaks the schema. */
export const cvData: Cv = cv.parse(data);
