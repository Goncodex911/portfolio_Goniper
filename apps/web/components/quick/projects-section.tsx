import { getDictionary, type Locale } from "@portfolio/shared/i18n";
import { getCv } from "@/lib/cv";
import { ProjectGrid } from "./project-grid";

export async function ProjectsSection({ lang }: { lang: Locale }) {
  const cv = await getCv();
  return (
    <section aria-labelledby="projects" className="space-y-6">
      <h2 id="projects" className="text-xl font-semibold">
        {getDictionary(lang).sections.projects}
      </h2>
      <ProjectGrid projects={cv.projects} lang={lang} />
    </section>
  );
}
