import { groupSkills } from "@portfolio/shared";
import { getDictionary, type Locale } from "@portfolio/shared/i18n";
import { getCv } from "@/lib/cv";
import { Badge } from "@/components/ui/badge";

export async function SkillsSection({ lang }: { lang: Locale }) {
  const cv = await getCv();
  const dict = getDictionary(lang);
  return (
    <section aria-labelledby="skills" className="space-y-6">
      <h2 id="skills" className="text-xl font-semibold">
        {dict.sections.skills}
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {groupSkills(cv.skills).map(({ group, skills }) => (
          <div key={group} className="space-y-2">
            <h3 className="font-semibold">{dict.zones[group]}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {skills.map((s) => (
                <li key={s.name}>
                  <Badge variant="outline">{s.name}</Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
