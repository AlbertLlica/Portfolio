"use client";

import React, { createContext, useContext } from "react";
import { usePathname, useRouter } from "next/navigation";
import en from "../locales/en.json";
import es from "../locales/es.json";
import { defaultLocale, isLocale, localizePath, LOCALE_COOKIE, stripLocale } from "../lib/i18n";

const translations = { en, es };

const LanguageContext = createContext({
  lang: defaultLocale,
  t: (key) => key,
  changeLanguage: () => {},
  localize: (path) => path,
});

// The language comes from the URL (/en/..., /es/...), so every page is
// rendered on the server already in the right language.
export const LanguageProvider = ({ lang, children }) => {
  const router = useRouter();
  const pathname = usePathname();

  const changeLanguage = (newLang) => {
    if (!isLocale(newLang) || newLang === lang) return;
    // remember the choice so "/" redirects to it next time
    document.cookie = `${LOCALE_COOKIE}=${newLang}; path=/; max-age=31536000; samesite=lax`;
    router.push(localizePath(stripLocale(pathname), newLang));
  };

  // returns strings, arrays or objects stored under a dotted key
  const t = (key) => {
    const parts = key.split(".");
    let val = translations[lang];
    for (const p of parts) {
      if (val == null) return key;
      val = val[p];
    }
    return val != null ? val : key;
  };

  const localize = (path) => localizePath(path, lang);

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, t, localize }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
