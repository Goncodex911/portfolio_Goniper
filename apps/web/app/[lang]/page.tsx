import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@portfolio/shared/i18n";

// Placeholder until the mode screen (E01-S06) and Quick View (E01-S07).
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <h1 className="text-3xl font-semibold">{dict.sections.about}</h1>
    </main>
  );
}
