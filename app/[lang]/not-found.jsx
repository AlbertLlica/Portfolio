"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { defaultLocale, isLocale, localizePath } from "@/lib/i18n";
import en from "@/locales/en.json";
import es from "@/locales/es.json";

const dictionaries = { en, es };

// not-found pages don't receive params; read the locale from the URL instead.
// (Using headers() here would make every page under [lang] dynamic.)
export default function NotFound() {
  const first = (usePathname() || "/").split("/")[1];
  const lang = isLocale(first) ? first : defaultLocale;
  const { notFound } = dictionaries[lang];

  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center px-4">
      <span className="font-primary text-8xl font-extrabold text-transparent text-outline">404</span>
      <h1 className="h2">{notFound.title}</h1>
      <p className="text-white/60 max-w-[480px]">{notFound.description}</p>
      <Link
        href={localizePath("/", lang)}
        className="inline-flex items-center justify-center h-[44px] px-6 rounded-full
        bg-accent text-primary font-primary text-sm font-semibold hover:bg-accent-hover transition-colors"
      >
        {notFound.back}
      </Link>
    </section>
  );
}
