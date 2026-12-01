// Shared i18n config, safe to import from server and client code.

export const locales = ["en", "es"];
export const defaultLocale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const isLocale = (value) => locales.includes(value);

// "/contact" -> "/es/contact", "/" -> "/es". External links and anchors are untouched.
export const localizePath = (path, lang) => {
  if (!path || !path.startsWith("/")) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
};

// "/en/work" -> "/work", "/en" -> "/"
export const stripLocale = (pathname = "/") => {
  const [, first, ...rest] = pathname.split("/");
  if (!isLocale(first)) return pathname;
  return "/" + rest.join("/");
};
