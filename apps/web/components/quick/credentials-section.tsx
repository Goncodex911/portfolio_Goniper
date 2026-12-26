import Image from "next/image";
import { byNewestDate, formatMonth } from "@portfolio/shared";
import { getDictionary, type Locale } from "@portfolio/shared/i18n";
import { getCv } from "@/lib/cv";
import { buttonVariants } from "@/components/ui/button";
import { ExternalLink } from "@/components/external-link";

const heading = "text-xl font-semibold";
const meta = "text-sm text-muted-foreground";
const link = `${buttonVariants({ variant: "link", size: "sm" })} px-0`;

// Languages, certificates and awards: short lists, server-rendered, no client JS.
export async function CredentialsSection({ lang }: { lang: Locale }) {
  const cv = await getCv();
  const dict = getDictionary(lang);
  const { newTab } = dict.actions;
  const certificates = [...cv.certificates].sort(byNewestDate);

  return (
    <>
      <section aria-labelledby="languages" className="space-y-4">
        <h2 id="languages" className={heading}>
          {dict.sections.languages}
        </h2>
        <ul className="space-y-2">
          {cv.languages.map((l) => (
            <li key={l.name.en}>
              <span className="font-semibold">{l.name[lang]}</span>
              <span className={meta}> — {l.level[lang]}</span>
              {l.certificate && <span className={meta}> · {l.certificate}</span>}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="certificates" className="space-y-4">
        <h2 id="certificates" className={heading}>
          {dict.sections.certificates}
        </h2>
        <ul className="divide-y divide-border">
          {certificates.map((c) => (
            <li key={c.id} className="flex flex-wrap items-baseline justify-between gap-x-4 py-2">
              <div className="min-w-0">
                <p className="font-medium">{c.name}</p>
                <p className={meta}>
                  {c.issuer}
                  {c.date && ` · ${formatMonth(c.date, lang)}`}
                </p>
              </div>
              {c.url && (
                <ExternalLink href={c.url} newTab={newTab} className={link}>
                  {dict.actions.verify}
                </ExternalLink>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="awards" className="space-y-4">
        <h2 id="awards" className={heading}>
          {dict.sections.awards}
        </h2>
        <ul className="space-y-6">
          {cv.awards.map((a) => (
            <li key={a.id} className="flex flex-col gap-4 sm:flex-row">
              {a.image && (
                <Image
                  src={a.image}
                  alt={`${a.title[lang]} — ${a.event}`}
                  width={180}
                  height={240}
                  className="h-60 w-45 shrink-0 rounded-lg object-cover"
                />
              )}
              <div className="space-y-1">
                <h3 className="font-semibold">
                  {a.title[lang]} · {a.event}
                </h3>
                <p className={meta}>
                  {[a.category?.[lang], a.organizer[lang], a.date.slice(0, 4)]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <p>{a.description[lang]}</p>
                {a.url && (
                  <ExternalLink href={a.url} newTab={newTab} className={link}>
                    {dict.actions.source}
                  </ExternalLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
