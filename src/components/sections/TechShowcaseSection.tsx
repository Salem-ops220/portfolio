import { useState } from 'react'
import { motion } from 'framer-motion'
import { PROFILE, TECH_CLOUD, type SkillItem } from '../../data/portfolio'
import { soundEngine } from '../../utils/sound'

type FilterCategory = 'all' | SkillItem['category']

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'frontend', label: 'FRONTEND' },
  { id: 'backend', label: 'BACKEND & DB' },
  { id: 'devops', label: 'DEVOPS & CLOUD' },
  { id: 'ai', label: 'AI & TESTING' },
]

export function TechShowcaseSection() {
  const [filter, setFilter] = useState<FilterCategory>('all')

  const visibleSkills =
    filter === 'all' ? TECH_CLOUD : TECH_CLOUD.filter((s) => s.category === filter)

  return (
    <section
      id="skills"
      className="relative z-10 border-t border-black/[0.06] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* 3D Open Aluminum Laptop Stage Anchor (avatar walks to side while 3D laptop takes center!) */}
        <div id="skills-stage" className="mb-20 sm:mb-28">
          <div className="mx-auto mb-6 max-w-[680px] rounded bg-white/75 p-3 text-center backdrop-blur-sm">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              04 · PRODUCTION TOOLCHAIN
            </p>
            <p className="text-[20px] leading-[1.45] tracking-[-0.02em] text-[#0A0A0A] sm:text-[26px]">
              Your product, engineered to ship. Open it up and see the production stack powering
              every deployment.
            </p>
          </div>

          {/* Open 3D Stage Window for the Mossy-Plinth Open Aluminum Laptop */}
          <div aria-hidden="true" className="pointer-events-none h-[340px] w-full sm:h-[430px]" />
        </div>

        {/* Organic Floating Stack Cloud */}
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[540px] rounded bg-white/75 p-3 backdrop-blur-sm">
            <h2 className="text-[clamp(2.3rem,5vw,4.4rem)] font-medium leading-[0.96] tracking-[-0.04em] text-[#0A0A0A]">
              Tools I Ship With.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-neutral-600">
              Battle-tested technologies across frontend UI, relational backends, zero-trust cloud
              DevOps, multimodal AI, and automated test suites.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTick(580)
                    setFilter(f.id)
                  }}
                  data-cursor="FILTER"
                  className={`rounded-full px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-all ${
                    active
                      ? 'bg-[#0A0A0A] text-white'
                      : 'border border-black/10 bg-white/90 text-neutral-600 backdrop-blur-sm hover:border-black/40 hover:text-[#0A0A0A]'
                  }`}
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Staggered Organic Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {visibleSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: idx * 0.02 }}
              className={`group flex flex-col justify-between rounded-[4px] border border-black/10 bg-white/92 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-black/40 hover:shadow-[0_16px_36px_rgba(10,10,10,0.06)] ${skill.offsetClass}`}
            >
              <div className="mb-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-400">
                <span>{skill.level}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-black/15 transition-colors group-hover:bg-[#5E6E54]" />
              </div>
              <span className="text-[16px] font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-[17px]">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Languages & Core Strengths Bar */}
        <div className="mt-20 grid grid-cols-1 gap-8 border-t border-black/10 bg-white/75 p-6 backdrop-blur-sm md:grid-cols-2">
          <div>
            <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">
              LANGUAGES
            </p>
            <div className="flex flex-wrap gap-3">
              {PROFILE.languages.map((l) => (
                <div
                  key={l.lang}
                  className="flex items-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-2"
                >
                  <span className="text-[14px] font-medium text-[#0A0A0A]">{l.lang}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E6E54]">
                    {l.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">
              CORE COMPETENCIES
            </p>
            <div className="flex flex-wrap gap-2.5">
              {PROFILE.competencies.map((c) => (
                <span
                  key={c}
                  className="border border-black/10 bg-white px-3.5 py-2 font-mono text-[11px] text-neutral-700"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
