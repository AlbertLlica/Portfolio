"use client";

import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { usePathname } from "next/navigation";
import Link from "next/link";
import { CiMenuFries } from "react-icons/ci";
import { useLanguage } from "../contexts/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import { Button } from "./ui/button";
import { stripLocale } from "../lib/i18n";

const links = [
    { name: 'home', path: '/' },
    { name: 'services', path: '/services' },
    { name: 'resume', path: '/resume' },
    { name: 'work', path: '/work' },
    { name: 'contact', path: '/contact' },
];

const MobileNav = () => {
  const pathname = stripLocale(usePathname());
  const { t, localize } = useLanguage();

  return (
    <Sheet>
      <SheetTrigger aria-label={t("nav.openMenu")} className="flex justify-center items-center">
        <CiMenuFries className="text-[32px] text-accent" />
      </SheetTrigger>
      <SheetContent title="Mobile navigation" className="flex flex-col p-6">
        {/* logo */}
        <div className="mt-12 mb-8 text-center">
          <SheetClose asChild>
            <Link href={localize("/")}>
              <span className="font-primary text-3xl font-semibold">
                Albert<span className="text-accent">.</span>
              </span>
            </Link>
          </SheetClose>
        </div>

        {/* nav */}
        <nav className="flex flex-col justify-center items-center gap-6 flex-1">
          {links.map((link, index) => (
            <SheetClose asChild key={index}>
              <Link
                href={localize(link.path)}
                aria-current={link.path === pathname ? "page" : undefined}
                className={`${
                  link.path === pathname ? "text-accent border-b-2 border-accent" : ""
                } font-primary text-xl capitalize hover:text-accent transition-colors`}
              >
                {t(`nav.${link.name}`)}
              </Link>
            </SheetClose>
          ))}
        </nav>

        {/* hire me + language */}
        <div className="pb-6 flex flex-col items-center gap-5">
          <Button asChild size="md" className="w-full">
            <a
              href={`https://wa.me/51971461834?text=${encodeURIComponent(t("header.whatsappMessage"))}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("header.hireMe")}
            </a>
          </Button>
          <LanguageSwitcher />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
