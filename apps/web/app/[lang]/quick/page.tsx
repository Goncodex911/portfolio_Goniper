import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@portfolio/shared/i18n";
import { buttonVariants } from "@/components/ui/button";

// Placeholder: Quick View sections arrive in E01-S07..S10.
export default async function QuickView({ params }: PageProps<"/[lang]/quick">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold">{dict.modeSelect.quickView}</h1>
      <Link href={`/${lang}`} className={buttonVariants({ variant: "outline" })}>
        {dict.actions.back}
      </Link>
    </main>
  );
}
