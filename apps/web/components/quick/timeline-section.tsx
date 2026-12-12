import { byNewest, cvData, formatPeriod } from "@portfolio/shared";
import { getDictionary, type Locale } from "@portfolio/shared/i18n";
import { Badge } from "@/components/ui/badge";

const item = "space-y-2 border-l-2 border-border pl-4";
const meta = "text-sm text-muted-foreground";

function Name({ text, url, newTab }: { text: string; url?: string | undefined; newTab: string }) {
  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="underline-offset-4 hover:underline"
    >
      {text}
      <span className="sr-only"> {newTab}</span>
    </a>
  ) : (
    text
  );
}

// Education and experience as two newest-first timelines.
export function TimelineSection({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const experience = [...cvData.experience].sort(byNewest);
  const education = [...cvData.education].sort(byNewest);

  return (
    <>
      <section aria-labelledby="experience" className="space-y-6">
        <h2 id="experience" className="text-xl font-semibold">
          {dict.sections.experience}
        </h2>
        <ol className="space-y-8">
          {experience.map((e) => (
            <li key={e.id} className={item}>
              <h3 className="font-semibold">
                {e.role[lang]} · <Name text={e.company} url={e.url} newTab={dict.actions.newTab} />
              </h3>
              <p className={meta}>
                {formatPeriod(e, lang)} · {dict.experienceType[e.type]} · {e.location[lang]}
              </p>
              <p>{e.summary[lang]}</p>
              {e.highlights.length > 0 && (
                <ul className="list-disc space-y-1 pl-5">
                  {e.highlights.map((h) => (
                    <li key={h.en}>{h[lang]}</li>
                  ))}
                </ul>
              )}
              <ul className="flex flex-wrap gap-1.5">
                {e.tech.map((t) => (
                  <li key={t}>
                    <Badge variant="outline">{t}</Badge>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="education" className="space-y-6">
        <h2 id="education" className="text-xl font-semibold">
          {dict.sections.education}
        </h2>
        <ol className="space-y-8">
          {education.map((e) => (
            <li key={e.id} className={item}>
              <h3 className="font-semibold">
                <Name text={e.school[lang]} url={e.url} newTab={dict.actions.newTab} />
              </h3>
              <p>
                {e.degree[lang]} · {e.field[lang]}
              </p>
              <p className={meta}>
                {formatPeriod(e, lang)} · {e.location[lang]}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
