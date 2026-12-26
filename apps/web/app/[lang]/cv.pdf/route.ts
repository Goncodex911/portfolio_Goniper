import { isLocale, locales, type Locale } from "@portfolio/shared/i18n";
import { getCv } from "@/lib/cv";
import { cvFileName, renderCv } from "@/lib/cv-pdf";

// Prerendered at build: one PDF per locale, served as a static file.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// "use cache" lets Cache Components prerender the PDF at build instead of on each request.
async function pdfFor(lang: Locale) {
  "use cache";
  return new Uint8Array(await renderCv(lang, await getCv()));
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/cv.pdf">) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });
  return new Response(await pdfFor(lang), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${cvFileName((await getCv()).profile.fullName, lang)}"`,
    },
  });
}
