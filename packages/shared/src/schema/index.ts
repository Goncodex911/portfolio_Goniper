import { z } from "zod";

export const locales = ["en", "vi"] as const;
export type Locale = (typeof locales)[number];

/** Text shown on the site, written in every supported locale. */
export const localized = z.object({ en: z.string().min(1), vi: z.string().min(1) });
export type Localized = z.infer<typeof localized>;

/** Month precision is enough for a CV: "2025-09". */
export const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Expected YYYY-MM");

/** `end: null` means "present". */
const period = { start: yearMonth, end: yearMonth.nullable() };

/** Site-relative asset path, e.g. "/images/avatar.webp". */
const assetPath = z.string().regex(/^\/[\w\-./]+$/, "Expected a path starting with /");

/** The three regions of the island; also how projects are grouped. */
export const zone = z.enum(["fullstack", "mobile", "ai"]);
export type Zone = z.infer<typeof zone>;

const id = z.string().regex(/^[a-z0-9-]+$/, "Expected a kebab-case id");

// Phone number and date of birth are deliberately absent: decided not to publish them (E00-S05).
export const profile = z.object({
  fullName: z.string().min(1),
  nickname: z.string().min(1),
  headline: localized,
  roles: z.array(z.string().min(1)).min(1),
  location: localized,
  email: z.email(),
  links: z.object({ github: z.url(), linkedin: z.url() }),
  avatar: assetPath,
  about: localized,
});

export const education = z.object({
  id,
  school: localized,
  url: z.url().optional(),
  degree: localized,
  field: localized,
  location: localized,
  ...period,
});

export const experience = z.object({
  id,
  company: z.string().min(1),
  url: z.url().optional(),
  role: localized,
  type: z.enum(["internship", "full-time", "part-time", "freelance"]),
  location: localized,
  ...period,
  summary: localized,
  highlights: z.array(localized),
  tech: z.array(z.string().min(1)),
});

export const project = z.object({
  id,
  name: z.string().min(1),
  subtitle: localized,
  summary: localized,
  zone,
  kind: z.enum(["personal", "team"]),
  teamSize: z.number().int().positive().optional(),
  role: localized,
  ...period,
  highlights: z.array(localized).min(1),
  /** Measured outcomes; empty until the owner provides real numbers. */
  results: z.array(localized),
  tech: z.array(z.string().min(1)).min(1),
  links: z.object({ github: z.url().optional(), demo: z.url().optional() }),
  images: z.array(assetPath),
  featured: z.boolean(),
});

export const skillCategory = z.enum([
  "language",
  "frontend",
  "backend",
  "database",
  "mobile",
  "ai",
  "devops",
  "integration",
  "tools",
  "soft",
]);

export const skill = z.object({
  name: z.string().min(1),
  category: skillCategory,
  /** 1–5; optional until the owner rates it. */
  level: z.number().int().min(1).max(5).optional(),
  /** Project ids that prove this skill. */
  projects: z.array(id),
});

export const language = z.object({
  name: localized,
  level: localized,
  certificate: z.string().optional(),
});

export const certificate = z.object({
  id,
  name: z.string().min(1),
  issuer: z.string().min(1),
  date: yearMonth.optional(),
  url: z.url().optional(),
  zone: z.enum(["fullstack", "mobile", "ai", "general"]),
});

export const award = z.object({
  id,
  title: localized,
  event: z.string().min(1),
  category: localized.optional(),
  organizer: localized,
  date: yearMonth,
  description: localized,
  url: z.url().optional(),
  image: assetPath.optional(),
});

/** The whole CV. Cross-references (skill → project) are checked here. */
export const cv = z
  .object({
    profile,
    education: z.array(education),
    experience: z.array(experience),
    projects: z.array(project),
    skills: z.array(skill),
    languages: z.array(language),
    certificates: z.array(certificate),
    awards: z.array(award),
  })
  .superRefine((data, ctx) => {
    const projectIds = new Set(data.projects.map((p) => p.id));
    data.skills.forEach((s, i) =>
      s.projects.forEach((p, j) => {
        if (!projectIds.has(p))
          ctx.addIssue({
            code: "custom",
            message: `Unknown project id "${p}"`,
            path: ["skills", i, "projects", j],
          });
      }),
    );
    for (const key of ["education", "experience", "projects"] as const) {
      data[key].forEach((item, i) => {
        // YYYY-MM strings sort chronologically.
        if (item.end && item.end < item.start)
          ctx.addIssue({ code: "custom", message: "end is before start", path: [key, i, "end"] });
      });
    }
    for (const key of ["education", "experience", "projects", "certificates", "awards"] as const) {
      const seen = new Set<string>();
      data[key].forEach((item, i) => {
        if (seen.has(item.id))
          ctx.addIssue({
            code: "custom",
            message: `Duplicate id "${item.id}"`,
            path: [key, i, "id"],
          });
        seen.add(item.id);
      });
    }
  });

export type Profile = z.infer<typeof profile>;
export type Education = z.infer<typeof education>;
export type Experience = z.infer<typeof experience>;
export type Project = z.infer<typeof project>;
export type SkillCategory = z.infer<typeof skillCategory>;
export type Skill = z.infer<typeof skill>;
export type Language = z.infer<typeof language>;
export type Certificate = z.infer<typeof certificate>;
export type Award = z.infer<typeof award>;
export type Cv = z.infer<typeof cv>;
