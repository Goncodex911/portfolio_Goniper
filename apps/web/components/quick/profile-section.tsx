import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { getDictionary, type Locale } from "@portfolio/shared/i18n";
import { getCv } from "@/lib/cv";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ExternalLink } from "@/components/external-link";

const contact = buttonVariants({ variant: "outline", size: "sm" });
const row = "flex flex-wrap justify-center gap-2 sm:justify-start";

// Server-only panel; the 3D world (E03) can reuse it.
export async function ProfileSection({ lang }: { lang: Locale }) {
  const cv = await getCv();
  const p = cv.profile;
  const dict = getDictionary(lang);
  const external = [
    ["GitHub", p.links.github],
    ["LinkedIn", p.links.linkedin],
  ] as const;

  return (
    <>
      <header className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
        <Image
          src={p.avatar}
          alt={p.fullName}
          width={160}
          height={160}
          priority
          className="size-32 shrink-0 rounded-full object-cover sm:size-40"
        />
        <div className="min-w-0 space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight">
            {p.fullName} <span className="text-muted-foreground">· {p.nickname}</span>
          </h1>
          <p className="text-muted-foreground">{p.headline[lang]}</p>
          <ul className={row}>
            {p.roles.map((role) => (
              <li key={role}>
                <Badge variant="secondary">{role}</Badge>
              </li>
            ))}
          </ul>
          <p className="flex items-center justify-center gap-1.5 text-sm sm:justify-start">
            <MapPin aria-hidden className="size-4" />
            {p.location[lang]}
          </p>
          <ul className={row}>
            <li>
              <a href={`mailto:${p.email}`} className={contact}>
                <Mail aria-hidden />
                {p.email}
              </a>
            </li>
            {external.map(([label, href]) => (
              <li key={label}>
                <ExternalLink href={href} newTab={dict.actions.newTab} className={contact}>
                  {label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section aria-labelledby="about" className="space-y-3">
        <h2 id="about" className="text-xl font-semibold">
          {dict.sections.about}
        </h2>
        <p className="leading-relaxed">{p.about[lang]}</p>
      </section>
    </>
  );
}
