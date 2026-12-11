import { ArrowUpRight, Moon, Sun, Sunrise } from 'lucide-react'
import { motion } from 'framer-motion'
import { PROFILE } from '../../data/portfolio'
import type { LightingMode } from '../../three/Stage'
import { soundEngine } from '../../utils/sound'

interface HeroSectionProps {
  lightingMode: LightingMode
  onLightingChange: (mode: LightingMode) => void
  onNavigate: (id: string) => void
}

const MODES: { id: LightingMode; label: string; cursor: string; Icon: typeof Sun }[] = [
  { id: 'day', label: 'DAY', cursor: 'DAY', Icon: Sun },
  { id: 'sunset', label: 'SUNSET', cursor: 'SUNSET', Icon: Sunrise },
  { id: 'night', label: 'NIGHT', cursor: 'NIGHT', Icon: Moon },
]

export function HeroSection({ lightingMode, onLightingChange, onNavigate }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen flex-col justify-between overflow-hidden pt-16 pb-6 sm:pt-20 sm:pb-8"
    >
      {/* Top Centered Display Headline */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="mb-3 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-500 sm:text-[11px]">
            SALEM AJIMI · 0 → LIVE WEBSITES · FULL-STACK &amp; CLOUD SHIPPING
          </p>
          <h1 className="mx-auto max-w-[1100px] text-[clamp(2.5rem,6.3vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.045em] text-[#0A0A0A]">
            <span className="block">{PROFILE.headlineLine1}</span>
            <span className="block">{PROFILE.headlineLine2}</span>
          </h1>
        </motion.div>
      </div>

      {/* Central Open Window Framing the Persistent Full-Screen 3D Stage */}
      <div className="pointer-events-none relative mx-auto my-1 h-[320px] w-full max-w-[1440px] sm:h-[380px] lg:h-[410px]">
        {/* Hand-drawn curved arrow annotation pointing to Salem's centered 3D avatar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="absolute bottom-3 left-[15%] hidden max-w-[225px] items-start gap-2 xl:flex"
        >
          <span className="mt-4 font-mono text-[11px] italic leading-snug text-neutral-600">
            &ldquo;That&apos;s me — building &amp; shipping your site live.&rdquo;
          </span>
          <svg
            width="54"
            height="46"
            viewBox="0 0 54 46"
            fill="none"
            className="-mt-2 shrink-0 text-neutral-700"
          >
            <path
              d="M5 41C23 38 39 26 46 6"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M50 13L46.2 5.2L39 9.8"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>

      {/* Bottom 3-Column Editorial Bar: Left Status / Center Lighting Switcher / Right Intro */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          {/* Left: Availability & Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="order-3 flex flex-col gap-3 lg:order-1 lg:col-span-4"
          >
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-600">
              <span className="pulse-sage h-2 w-2 rounded-full bg-[#6B8E5E]" />
              <span>AVAILABLE FOR CLIENT PROJECTS &amp; 2027 PFE</span>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 font-mono text-[11px] uppercase tracking-[0.12em]">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTick(620)
                  onNavigate('contact')
                }}
                data-cursor="HIRE"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#5E6E54] px-4 py-2 text-white transition-colors hover:bg-[#4A5941]"
              >
                Start A Project
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTick(560)
                  onNavigate('work')
                }}
                data-cursor="WORK"
                className="border-b border-black/30 pb-0.5 text-[#0A0A0A] transition-colors hover:border-black"
              >
                See Live Work
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB"
                className="border-b border-black/30 pb-0.5 text-[#0A0A0A] transition-colors hover:border-black"
              >
                GitHub ↗
              </a>
            </div>
          </motion.div>

          {/* Center: Signature Day / Sunset / Night 3-Stop 3D Lighting Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-4"
          >
            <div
              role="group"
              aria-label="3D scene lighting mode"
              className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-white/85 p-1 shadow-[0_6px_24px_rgba(0,0,0,0.05)] backdrop-blur-md"
            >
              {MODES.map(({ id, label, cursor, Icon }) => {
                const active = lightingMode === id
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    data-cursor={cursor}
                    onClick={() => {
                      soundEngine.playTick(id === 'day' ? 680 : id === 'sunset' ? 540 : 420)
                      onLightingChange(id)
                    }}
                    className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-all duration-300 ${
                      active
                        ? 'bg-[#0A0A0A] text-white shadow-sm'
                        : 'text-neutral-500 hover:text-[#0A0A0A]'
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    <span>{label}</span>
                  </button>
                )
              })}
            </div>
            <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-400">
              3D SCENE LIGHTING · SCROLL TO EXPLORE
            </span>
          </motion.div>

          {/* Right: Editorial Bio Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="order-2 lg:order-3 lg:col-span-4 lg:text-right"
          >
            <p className="ml-auto max-w-[380px] rounded bg-white/65 p-2 text-[14px] leading-[1.6] text-neutral-700 backdrop-blur-[2px] sm:text-[15px]">
              {PROFILE.shortBio}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
