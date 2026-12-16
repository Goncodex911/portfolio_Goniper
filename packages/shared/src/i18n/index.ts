// No zod here: this module is imported by client components and the proxy.
export const locales = ["en", "vi"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** First-visit locale: valid cookie → Accept-Language starting with "vi" → default. */
export const pickLocale = (cookie: string | undefined, acceptLanguage: string | null): Locale => {
  if (cookie && isLocale(cookie)) return cookie;
  return /^\s*vi\b/i.test(acceptLanguage ?? "") ? "vi" : defaultLocale;
};

/** "/en/quick?x=1" → "/vi/quick?x=1"; a path without a locale prefix gets one. */
export const swapLocale = (path: string, locale: Locale): string => {
  const [, first = "", rest = ""] = /^\/([^/?#]*)(.*)$/.exec(path) ?? [];
  return `/${locale}${isLocale(first) ? rest : path.replace(/^\/$/, "")}`;
};

// UI strings only; CV content is already bilingual in the seed data.
const en = {
  language: { name: "English", switchTo: "Switch to Vietnamese" },
  theme: { dark: "Dark mode" },
  modeSelect: {
    explore: "Explore the world",
    exploreHint: "Walk a 3D island where every place is part of my CV",
    comingSoon: "Coming soon",
    quickView: "Quick view",
    quickViewHint: "Everything on one page, in under a minute",
  },
  sections: {
    about: "About me",
    education: "Education",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    languages: "Languages",
    certificates: "Certificates",
    awards: "Awards",
    contact: "Contact",
  },
  actions: {
    downloadCv: "Download CV",
    back: "Back",
    newTab: "(opens in a new tab)",
    sourceCode: "Source code",
    liveDemo: "Live demo",
    close: "Close",
    verify: "Verify",
    source: "Source",
  },
  project: {
    viewDetails: "View details",
    problem: "Problem",
    role: "Role",
    solution: "Solution",
    results: "Results",
    personal: "Personal project",
    team: "Team project",
    teamSize: "{n} people",
  },
  zones: {
    label: "Filter projects by area",
    all: "All",
    fullstack: "Fullstack",
    mobile: "Mobile",
    ai: "AI",
    tools: "Tools",
  },
  time: { present: "Present" },
  experienceType: {
    internship: "Internship",
    "full-time": "Full-time",
    "part-time": "Part-time",
    freelance: "Freelance",
  },
};

export type Dictionary = typeof en;

// Typed as Dictionary so a missing or extra key fails typecheck.
const vi: Dictionary = {
  language: { name: "Tiếng Việt", switchTo: "Chuyển sang tiếng Anh" },
  theme: { dark: "Chế độ tối" },
  modeSelect: {
    explore: "Khám phá thế giới",
    exploreHint: "Dạo quanh hòn đảo 3D, mỗi nơi là một phần CV của tôi",
    comingSoon: "Sắp ra mắt",
    quickView: "Xem nhanh",
    quickViewHint: "Mọi thông tin trên một trang, xem trong chưa tới một phút",
  },
  sections: {
    about: "Giới thiệu",
    education: "Học vấn",
    experience: "Kinh nghiệm",
    projects: "Dự án",
    skills: "Kỹ năng",
    languages: "Ngoại ngữ",
    certificates: "Chứng chỉ",
    awards: "Giải thưởng",
    contact: "Liên hệ",
  },
  actions: {
    downloadCv: "Tải CV",
    back: "Quay lại",
    newTab: "(mở trong tab mới)",
    sourceCode: "Mã nguồn",
    liveDemo: "Bản demo",
    close: "Đóng",
    verify: "Xác minh",
    source: "Nguồn",
  },
  project: {
    viewDetails: "Xem chi tiết",
    problem: "Bài toán",
    role: "Vai trò",
    solution: "Giải pháp",
    results: "Kết quả",
    personal: "Dự án cá nhân",
    team: "Dự án nhóm",
    teamSize: "{n} người",
  },
  zones: {
    label: "Lọc dự án theo lĩnh vực",
    all: "Tất cả",
    fullstack: "Fullstack",
    mobile: "Mobile",
    ai: "AI",
    tools: "Công cụ",
  },
  time: { present: "Hiện tại" },
  experienceType: {
    internship: "Thực tập",
    "full-time": "Toàn thời gian",
    "part-time": "Bán thời gian",
    freelance: "Tự do",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, vi };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
