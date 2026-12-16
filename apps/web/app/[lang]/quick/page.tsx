import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, getDictionary } from "@portfolio/shared/i18n";
import { CredentialsSection } from "@/components/quick/credentials-section";
import { ProfileSection } from "@/components/quick/profile-section";
import { ProjectsSection } from "@/components/quick/projects-section";
import { SkillsSection } from "@/components/quick/skills-section";
import { TimelineSection } from "@/components/quick/timeline-section";
import { buttonVariants } from "@/components/ui/button";

export default async function QuickView({ params }: PageProps<"/[lang]/quick">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-16 sm:px-8">
      <Link
        href={`/${lang}`}
        className={`${buttonVariants({ variant: "ghost", size: "sm" })} self-start`}
      >
        ← {getDictionary(lang).actions.back}
      </Link>
      <ProfileSection lang={lang} />
      <TimelineSection lang={lang} />
      <ProjectsSection lang={lang} />
      <SkillsSection lang={lang} />
      <CredentialsSection lang={lang} />
    </main>
  );
}
