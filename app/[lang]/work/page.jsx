"use client"

import Image from "next/image";
import { motion } from "framer-motion";
import { BsGithub } from "react-icons/bs";
import { FiArrowUpRight } from "react-icons/fi";

import { useLanguage } from "@/contexts/LanguageContext";
import PageHeader from "@/components/PageHeader";

const ProjectCard = ({ project, t }) => (
  <article className="card group overflow-hidden flex flex-col hover:border-accent/50 transition-colors">
    {/* image */}
    <div className="relative aspect-[16/10] bg-white/5 overflow-hidden">
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>

    {/* content */}
    <div className="p-6 xl:p-8 flex flex-col gap-4 flex-1">
      <div className="flex items-center justify-between">
        <span className="eyebrow">{t(`work.categories.${project.category}`)}</span>
        <span className="font-primary text-sm text-white/30">{project.num}</span>
      </div>
      <h2 className="h3">{project.title}</h2>
      <p className="text-white/60 text-sm xl:text-base line-clamp-4">{project.description}</p>
      {project.usage && (
        <p className="text-white/50 text-sm flex-1">
          <span className="text-accent font-semibold">{t("work.usage")}: </span>
          {project.usage}
        </p>
      )}

      {project.gallery?.length > 0 && (
        <div>
          <p className="text-white/50 text-xs uppercase tracking-wider mb-2">{t("work.gallery")}</p>
          <div className="grid grid-cols-2 gap-2">
            {project.gallery.map((shot) => (
              <a
                key={shot.src}
                href={shot.src}
                target="_blank"
                rel="noopener noreferrer"
                className="group/shot relative aspect-[16/10] overflow-hidden rounded-md border border-white/10 hover:border-accent transition-colors"
                title={shot.caption}
              >
                <Image
                  src={shot.src}
                  alt={shot.caption}
                  fill
                  sizes="(min-width: 1200px) 260px, 45vw"
                  className="object-cover object-top transition-transform duration-500 group-hover/shot:scale-[1.04]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-black/70 px-2 py-1 text-[11px] text-white/80">
                  {shot.caption}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      <ul className="flex flex-wrap gap-2" aria-label="Stack">
        {project.stack.map((item, index) => (
          <li key={index} className="chip">{item.name}</li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3 pt-2">
        {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 h-[40px]
          font-primary text-sm hover:border-accent hover:text-accent transition-colors"
        >
          <BsGithub aria-hidden="true" />
          {t("work.viewCode")}
        </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent text-primary px-5 h-[40px]
            font-primary text-sm font-semibold hover:bg-accent-hover transition-colors"
          >
            {project.isSite ? t("work.viewSite") : t("work.viewDemo")}
            <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  </article>
);

const Work = () => {
  const { t } = useLanguage();
  const projects = t("work.items");
  const list = Array.isArray(projects) ? projects : [];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 1, duration: 0.4, ease: "easeIn" } }}
      className="py-10 xl:py-16"
    >
      <div className="container mx-auto">
        <PageHeader
          eyebrow={t("pages.work.eyebrow")}
          title={t("pages.work.title")}
          subtitle={t("pages.work.subtitle")}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {list.map((project) => (
            <ProjectCard key={project.num} project={project} t={t} />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Work;
