import { NextResponse } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE } from "./lib/i18n";

// Pick the language for a URL without locale prefix: saved choice first,
// then the browser's Accept-Language, then the default.
const detectLocale = (request) => {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;

  const header = request.headers.get("accept-language") || "";
  const preferred = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? parseFloat(q) : 1 };
    })
    .sort((a, b) => b.q - a.q)
    .find(({ lang }) => isLocale(lang));

  return preferred ? preferred.lang : defaultLocale;
};

export function proxy(request) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (isLocale(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${detectLocale(request)}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.redirect(url);
}

export const config = {
  // skip Next internals, API routes and any file with an extension (images, favicon, cv.pdf...)
  matcher: ["/((?!_next|api|.*[.]).*)"],
};
