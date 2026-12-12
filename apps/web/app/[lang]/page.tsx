import Link from "next/link";
import { notFound } from "next/navigation";
import { cvData } from "@portfolio/shared";
import { getDictionary, isLocale } from "@portfolio/shared/i18n";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const focusRing =
  "block h-full w-full rounded-xl text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

// Mode select: no 3D code here, the world loads only on /world (E03).
export default async function ModeSelect({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang).modeSelect;
  const { fullName, nickname, headline } = cvData.profile;

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-10 p-8">
      <header className="max-w-2xl space-y-3 text-center">
        <h1 className="text-4xl font-semibold tracking-tight">
          {fullName} <span className="text-muted-foreground">· {nickname}</span>
        </h1>
        <p className="text-lg text-muted-foreground">{headline[lang]}</p>
      </header>

      <ul className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
        <li>
          {/* Disabled link (no href): focusable and announced as unavailable until /world ships. */}
          <a
            role="link"
            aria-disabled="true"
            tabIndex={0}
            className={`${focusRing} cursor-not-allowed`}
          >
            <Card className="h-full opacity-70">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  {t.explore} <Badge variant="secondary">{t.comingSoon}</Badge>
                </CardTitle>
                <CardDescription>{t.exploreHint}</CardDescription>
              </CardHeader>
            </Card>
          </a>
        </li>
        <li>
          <Link href={`/${lang}/quick`} className={focusRing}>
            <Card className="h-full transition hover:ring-foreground/30">
              <CardHeader>
                <CardTitle className="text-xl">{t.quickView}</CardTitle>
                <CardDescription>{t.quickViewHint}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </li>
      </ul>
    </main>
  );
}
