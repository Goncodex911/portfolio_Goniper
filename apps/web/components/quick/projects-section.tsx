import { cvData } from "@portfolio/shared";
import { getDictionary, type Locale } from "@portfolio/shared/i18n";
import { ProjectGrid } from "./project-grid";

export function ProjectsSection({ lang }: { lang: Locale }) {
  return (
    <section aria-labelledby="projects" className="space-y-6">
      <h2 id="projects" className="text-xl font-semibold">
        {getDictionary(lang).sections.projects}
      </h2>
      <ProjectGrid projects={cvData.projects} lang={lang} />
    </section>
  );
}
