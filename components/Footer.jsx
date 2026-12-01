"use client";

import Social from "./Social";
import { useLanguage } from "../contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] mt-16">
      <div className="container mx-auto py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-white/50 text-center sm:text-left">
          © {year} Albert Llica · {t("footer.location")}
        </p>
        <Social
          containerStyles="flex gap-3"
          iconStyles="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center
          text-white/60 hover:text-accent hover:border-accent transition-colors"
        />
      </div>
    </footer>
  );
};

export default Footer;
