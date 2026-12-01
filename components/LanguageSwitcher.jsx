"use client";

import { useLanguage } from "../contexts/LanguageContext";
import { locales } from "../lib/i18n";

const labels = { en: "English", es: "Español" };

// Segmented control: both languages visible, the active one highlighted.
const LanguageSwitcher = ({ className = "" }) => {
  const { lang, changeLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language / Idioma"
      className={`inline-flex rounded-full border border-white/15 p-1 font-primary text-xs ${className}`}
    >
      {locales.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => changeLanguage(code)}
            aria-pressed={active}
            aria-label={labels[code]}
            className={`uppercase px-3 py-1 rounded-full transition-colors ${
              active ? "bg-accent text-primary font-bold" : "text-white/70 hover:text-white"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
