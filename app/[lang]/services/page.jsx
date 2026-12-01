"use client"

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiBarChart2, FiCloud, FiCode, FiSmartphone } from "react-icons/fi";
import { useLanguage } from "@/contexts/LanguageContext";
import PageHeader from "@/components/PageHeader";

// one icon per service, in the same order as services.items
const icons = [FiCode, FiSmartphone, FiCloud, FiBarChart2];

const Services = () => {
  const { t, localize } = useLanguage();
  let services = t("services.items");
  if (!Array.isArray(services)) {
    services = [];
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 1, duration: 0.4, ease: "easeIn" } }}
      className="py-10 xl:py-16"
    >
      <div className="container mx-auto">
        <PageHeader
          eyebrow={t("pages.services.eyebrow")}
          title={t("pages.services.title")}
          subtitle={t("pages.services.subtitle")}
        />

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const Icon = icons[index % icons.length];
            return (
              <li key={index}>
                <Link
                  href={localize(service.href || "/contact")}
                  className="card group h-full p-7 xl:p-9 flex flex-col gap-5
                  hover:border-accent/50 hover:bg-surface-hover transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center text-2xl">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="font-primary text-sm text-white/30">{service.num}</span>
                  </div>
                  <h2 className="h3 group-hover:text-accent transition-colors">{service.title}</h2>
                  <p className="text-white/60 flex-1">{service.description}</p>
                  <span className="inline-flex items-center gap-2 font-primary text-sm text-accent">
                    {t("services.cta")}
                    <FiArrowUpRight
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.section>
  );
};

export default Services;
