"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FiDownload, FiArrowRight } from "react-icons/fi";
import { useLanguage } from "@/contexts/LanguageContext";

//components
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import Stats from "@/components/Stats";

const Home = ({ stats }) => {
  const { t, localize } = useLanguage();
  return (
    <section className="overflow-x-hidden">
      <div className="container mx-auto pt-8 pb-12 xl:pt-16 xl:pb-20">
        <div className="flex flex-col xl:flex-row items-center justify-between gap-10 xl:gap-16">
          {/* text */}
          <div className="text-center xl:text-left order-2 xl:order-none max-w-[600px]">
            {/* availability badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {t("home.available")}
            </span>

            <h1 className="h1 mb-4">
              {t("home.greeting")} <span className="text-accent whitespace-nowrap">Albert Llica</span>
            </h1>
            <p className="font-primary text-lg xl:text-xl text-white/90 mb-5">
              {t("home.profession")}
            </p>
            <p className="text-white/60 text-base xl:text-lg mb-8">
              {t("home.intro")}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center xl:justify-start gap-4 mb-8">
              <Button asChild size="md" className="w-full sm:w-auto">
                <Link href={localize("/work")}>
                  {t("home.viewWork")}
                  <FiArrowRight className="text-lg" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="md" className="w-full sm:w-auto">
                <a
                  href="https://drive.google.com/uc?export=download&id=1p7ivbuVtM0l9vrp9FPuCfbuMSglqU9bW"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("home.downloadCV")}
                  <FiDownload className="text-lg" aria-hidden="true" />
                </a>
              </Button>
            </div>

            <Social
              containerStyles="flex justify-center xl:justify-start gap-3"
              iconStyles="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center
              text-white/70 hover:text-primary hover:bg-accent hover:border-accent transition-colors"
            />
          </div>

          {/* photo */}
          <div className="order-1 xl:order-none flex-shrink-0">
            <Photo />
          </div>
        </div>
      </div>
      <Stats values={stats} />
    </section>
  );
};

export default Home;
