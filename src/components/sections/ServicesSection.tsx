import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../../data/portfolio'
import { soundEngine } from '../../utils/sound'

interface ServicesSectionProps {
  onNavigate: (id: string) => void
  onHoverService?: (serviceIndex: number) => void
}

export function ServicesSection({ onNavigate, onHoverService }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState(SERVICES[0].id)
  const activeIndex = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === activeId)
  )
  const activeService = SERVICES[activeIndex] ?? SERVICES[0]

  const activate = (id: string, idx: number) => {
    setActiveId(id)
    onHoverService?.(idx)
  }

  return (
    <section
      id="services"
      className="relative z-10 border-t border-black/[0.06] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Oversized Editorial Heading */}
        <div className="mb-14 lg:mb-20">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            05 · CAPABILITIES
          </p>
          <h2 className="text-[clamp(2.8rem,7.2vw,6.8rem)] font-medium leading-[0.9] tracking-[-0.048em] text-[#0A0A0A]">
            Things I Build
            <span className="block text-neutral-400">For Teams.</span>
          </h2>
        </div>

        {/* Asymmetric Split: Left Open 3D Mossy Rock Viewport + Focus Card, Right Service List */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:sticky lg:top-20 lg:col-span-5">
            {/* Open 3D Window Framing Salem Seated on the Mossy Boulder (`sitting.fbx`) */}
            <div aria-hidden="true" className="pointer-events-none h-[260px] w-full sm:h-[320px]" />

            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="rounded-[4px] border border-black/10 bg-white/90 p-6 shadow-[0_18px_44px_rgba(10,10,10,0.05)] backdrop-blur-md"
            >
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E6E54]">
                <span>ACTIVE FOCUS</span>
                <span>READY TO SHIP</span>
              </div>
              <h3 className="text-[21px] font-medium tracking-[-0.03em] text-[#0A0A0A]">
                {activeService.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-neutral-600">
                {activeService.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-black/10 pt-4">
                {activeService.tools.map((tool) => (
                  <span
                    key={tool}
                    className="bg-black/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#0A0A0A]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Hand-drawn annotation homage ("Shipped!") */}
            <div className="flex items-start gap-3 rounded bg-white/75 p-3 pl-2 backdrop-blur-sm">
              <svg
                width="46"
                height="42"
                viewBox="0 0 46 42"
                fill="none"
                className="shrink-0 text-neutral-700"
                aria-hidden="true"
              >
                <path
                  d="M6 4C8 21 18 33 38 35"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
                <path
                  d="M32 29L39 35.2L31.5 40"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div>
                <span className="font-mono text-[11px] font-bold italic text-[#5E6E54]">
                  Shipped!
                </span>
                <p className="mt-1 max-w-[340px] text-[14px] leading-relaxed text-neutral-600">
                  Pick one layer, or trust me with the full vertical slice — from React 19 UI to
                  Vault-secured AWS deployments.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Oversized Right-Aligned List */}
          <div className="divide-y divide-black/12 rounded-[4px] border-y border-black/12 bg-white/75 px-5 backdrop-blur-sm lg:col-span-7">
            {SERVICES.map((service, idx) => {
              const isActive = service.id === activeId
              return (
                <button
                  key={service.id}
                  type="button"
                  onMouseEnter={() => activate(service.id, idx)}
                  onFocus={() => activate(service.id, idx)}
                  onClick={() => {
                    soundEngine.playTick(600)
                    activate(service.id, idx)
                    onNavigate('contact')
                  }}
                  data-cursor="EXPLORE"
                  className="group flex w-full flex-col items-start py-8 text-left transition-all lg:items-end lg:text-right"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-[clamp(1.9rem,3.8vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.04em] transition-all duration-300 ${
                        isActive
                          ? 'text-[#0A0A0A] lg:-translate-x-2'
                          : 'text-neutral-400 group-hover:text-[#0A0A0A]'
                      }`}
                    >
                      {service.title}
                    </span>
                    <ArrowUpRight
                      className={`h-6 w-6 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'translate-x-0 text-[#5E6E54] opacity-100'
                          : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                    />
                  </div>
                  <span className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                    {service.monoTag}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
