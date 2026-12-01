"use client"

import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaFigma,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";


import {SiTailwindcss, SiNextdotjs, SiFastapi, SiFlutter, SiCplusplus} from "react-icons/si";

// data is now driven from translation files

import { useLanguage } from "@/contexts/LanguageContext";

// helper to map paragraph data or arrays if required


import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import PageHeader from "@/components/PageHeader";

// Icon mapping for skills (cannot be translated, fixed icons)
const skillIconMap = {
  "HTML5": <FaHtml5/>,
  "CSS3": <FaCss3/>,
  "JavaScript": <FaJs/>,
  "React": <FaReact/>,
  "Tailwind CSS": <SiTailwindcss/>,
  "Next.js": <SiNextdotjs/>,
  "Node.js": <FaNodeJs/>,
  "Figma": <FaFigma/>,
  "Python": <FaPython/>,
  "FastAPI": <SiFastapi/>,
  "Flutter": <SiFlutter/>,
  "C++": <SiCplusplus/>,
};

// Card used for both experience and education entries
const TimelineCard = ({ duration, title, place }) => (
  <li className="card p-6 flex flex-col gap-2">
    <span className="font-primary text-sm text-accent">{duration}</span>
    <h3 className="h3">{title}</h3>
    <p className="text-white/60 text-sm">{place}</p>
  </li>
);

const SectionIntro = ({ title, description }) => (
  <div className="mb-8">
    <h2 className="h2 mb-3">{title}</h2>
    <p className="text-white/60 max-w-[680px]">{description}</p>
  </div>
);

const Resume = () => {
  const { t } = useLanguage();
  const about = t("resume.about") || {};
  if (!Array.isArray(about.info)) about.info = [];
  const experience = t("resume.experience") || {};
  if (!Array.isArray(experience.items)) experience.items = [];
  const education = t("resume.education") || {};
  if (!Array.isArray(education.items)) education.items = [];
  const skills = t("resume.skills") || {};
  if (!Array.isArray(skills.skilllist)) skills.skilllist = [];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 1, duration: 0.4, ease: "easeIn" } }}
      className="py-10 xl:py-16"
    >
      <div className="container mx-auto">
        <PageHeader
          eyebrow={t("pages.resume.eyebrow")}
          title={t("pages.resume.title")}
          subtitle={t("pages.resume.subtitle")}
        />

        <Tabs defaultValue="experience" className="flex flex-col xl:flex-row gap-8 xl:gap-14">
          <TabsList className="grid grid-cols-2 sm:grid-cols-4 xl:flex xl:flex-col w-full xl:w-[280px] xl:flex-shrink-0 gap-3 p-0 self-start xl:sticky xl:top-[110px]">
            <TabsTrigger value="experience">{t("resume.tabs.experience")}</TabsTrigger>
            <TabsTrigger value="education">{t("resume.tabs.education")}</TabsTrigger>
            <TabsTrigger value="skills">{t("resume.tabs.skills")}</TabsTrigger>
            <TabsTrigger value="about">{t("resume.tabs.about")}</TabsTrigger>
          </TabsList>

          <div className="flex-1 min-w-0">
            {/* experience */}
            <TabsContent value="experience" className="mt-0">
              <SectionIntro title={experience.title} description={experience.description} />
              <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {experience.items.map((item, index) => (
                  <TimelineCard
                    key={index}
                    duration={item.duration}
                    title={item.position}
                    place={item.company}
                  />
                ))}
              </ul>
            </TabsContent>

            {/* education */}
            <TabsContent value="education" className="mt-0">
              <SectionIntro title={education.title} description={education.description} />
              <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {education.items.map((item, index) => (
                  <TimelineCard
                    key={index}
                    duration={item.duration}
                    title={item.degree}
                    place={item.institution}
                  />
                ))}
              </ul>
            </TabsContent>

            {/* skills */}
            <TabsContent value="skills" className="mt-0">
              <SectionIntro title={skills.title} description={skills.description} />
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {skills.skilllist.map((skill, index) => (
                  <li
                    key={index}
                    className="card group py-6 flex flex-col items-center justify-center gap-3
                    hover:border-accent/50 transition-colors"
                  >
                    <span className="text-5xl text-white/80 group-hover:text-accent transition-colors" aria-hidden="true">
                      {skillIconMap[skill.name] || null}
                    </span>
                    <span className="font-primary text-sm text-white/70">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </TabsContent>

            {/* about */}
            <TabsContent value="about" className="mt-0">
              <SectionIntro title={about.title} description={about.description} />
              <dl className="card p-6 xl:p-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                {about.info.map((item, index) => (
                  <div key={index} className="flex flex-col gap-1">
                    <dt className="text-sm text-white/50">{item.fieldName}</dt>
                    <dd className="font-primary text-white break-words">{item.fieldValue}</dd>
                  </div>
                ))}
              </dl>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </motion.section>
  );
};

export default Resume;
