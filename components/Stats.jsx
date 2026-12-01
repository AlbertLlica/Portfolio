"use client"

import CountUp from "react-countup"
import { useEffect, useState } from "react"
import { useLanguage } from "../contexts/LanguageContext"

// Each counter fixes its timing when it mounts, so later prop changes don't
// restart the animation. Counters remount when the language changes (their
// key includes the text) and then use the shorter timing.
const StatCounter = ({ end, index, firstLoad, className }) => {
  const [timing] = useState(() =>
    firstLoad ? { delay: 1.2, duration: 2.6 } : { delay: 0.2, duration: 1.8 }
  )

  return (
    <CountUp
      end={end}
      duration={timing.duration}
      delay={timing.delay + index * 0.15}
      className={className}
    />
  )
}

const ORDER = ["years", "repos", "commits", "tech"]

// values: { years, repos, commits } computed on the server (null = unavailable).
// "tech" is the number of skills listed in the resume, so both always match.
const Stats = ({ values = {} }) => {
  const { t } = useLanguage()
  const labels = t("stats") || {}
  const skills = t("resume.skills.skilllist")

  const live = {
    ...values,
    tech: Array.isArray(skills) ? skills.length : null,
  }

  const stats = ORDER.filter((key) => labels[key]).map((key) => ({
    key,
    num: live[key] ?? labels[key].num,
    text: labels[key].text,
  }))

  const [firstLoad, setFirstLoad] = useState(true)

  useEffect(() => {
    const id = setTimeout(() => setFirstLoad(false), 0)
    return () => clearTimeout(id)
  }, [])

  return (
    <section className="pb-4">
      <div className="container mx-auto">
        <ul className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((item, index) => (
            <li
              key={`${item.text}-${index}`}
              className="card px-5 py-6 xl:px-8 xl:py-7 flex flex-col gap-1 text-center xl:text-left"
            >
              <span className="font-primary text-4xl xl:text-5xl font-bold text-white">
                <StatCounter
                  key={`${item.text}-${item.num}`}
                  end={item.num}
                  index={index}
                  firstLoad={firstLoad}
                />
                <span className="text-accent">+</span>
              </span>
              <span className="text-sm xl:text-base text-white/60">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Stats
