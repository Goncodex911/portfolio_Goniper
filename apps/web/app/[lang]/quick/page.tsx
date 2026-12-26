import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { jsonLdScript, personJsonLd, siteUrl } from "@portfolio/shared";
import { isLocale, getDictionary } from "@portfolio/shared/i18n";
import { alternatesFor } from "@/lib/seo";
import { getCv } from "@/lib/cv";
import { CredentialsSection } from "@/components/quick/credentials-section";
import { ProfileSection } from "@/components/quick/profile-section";
import { ProjectsSection } from "@/components/quick/projects-section";
import { SkillsSection } from "@/components/quick/skills-section";
import { TimelineSection } from "@/components/quick/timeline-section";
import { buttonVariants } from "@/components/ui/button";

export async function generateMetadata({ params }: PageProps<"/[lang]/quick">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: getDictionary(lang).modeSelect.quickView,
    alternates: alternatesFor(lang, "/quick"),
  };
}

export default async function QuickView({ params }: PageProps<"/[lang]/quick">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { profile } = await getCv();
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-16 sm:px-8">
      <Link
        href={`/${lang}`}
        className={`${buttonVariants({ variant: "ghost", size: "sm" })} self-start`}
      >
        ← {getDictionary(lang).actions.back}
      </Link>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(personJsonLd(profile, lang, siteUrl(process.env))),
        }}
      />
      <ProfileSection lang={lang} />
      <TimelineSection lang={lang} />
      <ProjectsSection lang={lang} />
      <SkillsSection lang={lang} />
      <CredentialsSection lang={lang} />
    </main>
  );
}
