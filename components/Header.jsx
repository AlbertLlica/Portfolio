"use client";

import Link from "next/link";
import { Button } from "./ui/button";

import { useLanguage } from "../contexts/LanguageContext";
//components
import Nav from "./Nav";
import MobileNav from "./MobileNav";
import LanguageSwitcher from "./LanguageSwitcher";

const Header = () => {
  const { t, localize } = useLanguage();
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-primary/80 backdrop-blur-md text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50
        focus:bg-accent focus:text-primary focus:px-4 focus:py-2 focus:rounded"
      >
        {t("nav.skipToContent")}
      </a>
      <div className="container mx-auto h-[72px] xl:h-[84px] flex justify-between items-center">
        {/* Logo */}
        <Link href={localize("/")} className="font-primary text-2xl xl:text-3xl font-semibold">
          Albert<span className="text-accent">.</span>
        </Link>

        {/* desktop nav, hire me button and language */}
        <div className="hidden xl:flex items-center gap-8">
          <Nav />
          <LanguageSwitcher />
          <Button asChild>
            <a
              href={`https://wa.me/51971461834?text=${encodeURIComponent(
                t("header.whatsappMessage")
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("header.hireMe")}
            </a>
          </Button>
        </div>

        {/* mobile nav */}
        <div className="xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
