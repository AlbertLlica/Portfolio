"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "../contexts/LanguageContext";
import { stripLocale } from "../lib/i18n";

const links = [
    {
        name: "home",
        path: "/",
    },
    {
        name: "services",
        path: "/services",
    },
    {
        name: "resume",
        path: "/resume",
    },
    {
        name: "work",
        path: "/work",
    },
    {
        name: "contact",
        path: "/contact",
    },
];

const Nav = () => {
  const pathname = stripLocale(usePathname());
  const { t, localize } = useLanguage();
  return( 
    <nav className="flex gap-7 font-primary text-sm">
        {links.map((link, index) => {
            return (
            <Link 
                href={localize(link.path)} 
                key={index} 
                aria-current={link.path === pathname ? "page" : undefined}
                className={`${
                    link.path === pathname ? "text-accent border-b-2 border-accent" : ""
                } capitalize font-medium py-1 hover:text-accent transition-colors`}>
                {t(`nav.${link.name}`)}
            </Link>
            );
        })}
    </nav>
  );
};

export default Nav;