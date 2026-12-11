import { NextResponse, type NextRequest } from "next/server";
import { pickLocale } from "@portfolio/shared/i18n";

// Only the bare root needs a locale; every page lives under /[lang], so assets never reach here.
export function proxy(request: NextRequest) {
  const locale = pickLocale(
    request.cookies.get("NEXT_LOCALE")?.value,
    request.headers.get("accept-language"),
  );
  const url = request.nextUrl.clone(); // keeps the query string (e.g. ?ref=linkedin)
  url.pathname = `/${locale}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: "/" };
