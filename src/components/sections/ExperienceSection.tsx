import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import { EXPERIENCE_SLIDES } from '../../data/portfolio'
import { soundEngine } from '../../utils/sound'

interface ExperienceSectionProps {
  onSlideChange?: (slideIndex: number) => void
}

export function ExperienceSection({ onSlideChange }: ExperienceSectionProps) {
  const [index, setIndex] = useState(0)
  const slide = EXPERIENCE_SLIDES[index]

  const selectSlide = (nextIdx: number) => {
    setIndex(nextIdx)
    onSlideChange?.(nextIdx)
  }

  const prev = () => {
    soundEngine.playTick(480)
    selectSlide((index - 1 + EXPERIENCE_SLIDES.length) % EXPERIENCE_SLIDES.length)
  }

  const next = () => {
    soundEngine.playTick(620)
    selectSlide((index + 1) % EXPERIENCE_SLIDES.length)
  }

  return (
    <section
      id="experience"
      className="relative z-10 border-t border-black/[0.06] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Top-left editorial heading */}
        <div className="mb-12 max-w-[660px] lg:mb-16">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            01 · PROVEN DELIVERY · FROM CONCEPT TO LIVE USERS
          </p>
          <h2 className="text-[clamp(2.2rem,4.8vw,4.3rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#0A0A0A]">
            Idea To Launch.
            <br />
            Design To Code.
            <br />
            Built To Be Seen.
          </h2>
        </div>

        {/* 2-Column Editorial Split: Open Left 3D Desk Stage + Right Frosted Experience Card */}
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left: Open 3D Stage Window for Salem seated at the Studio Desk (`talking.fbx`) */}
          <div className="pointer-events-none lg:col-span-6">
            <div className="h-[300px] w-full sm:h-[380px]" />

            <div className="mt-2 flex items-center justify-between border-t border-black/10 bg-[#FAFAFA]/80 pt-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <svg
                  width="42"
                  height="26"
                  viewBox="0 0 42 26"
                  fill="none"
                  className="text-[#0A0A0A]"
                  aria-hidden="true"
                >
                  <path
                    d="M4 21C4 12.5 11.5 6 21 6C30.5 6 38 12.5 38 21"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <circle cx="11" cy="9" r="3.2" fill="currentColor" />
                  <circle cx="31" cy="9" r="3.2" fill="currentColor" />
                  <path
                    d="M15 16H19M23 16H27"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path d="M2 21H40" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                  DOCKER · VAULT · AWS SSM · REACT 19
                </span>
              </div>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400 sm:inline">
                TUNIS ⇄ CAIRO
              </span>
            </div>
          </div>

          {/* Right: Interactive Carousel */}
          <div className="rounded-[6px] border border-black/[0.08] bg-white/88 p-6 shadow-[0_20px_60px_rgba(10,10,10,0.05)] backdrop-blur-md sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-black/15 pb-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                EXPERIENCE &amp; LEADERSHIP
              </span>

              <div className="flex items-center gap-4">
                <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#0A0A0A]">
                  {slide.indexLabel}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous experience"
                    data-cursor="PREV"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next experience"
                    data-cursor="NEXT"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="min-h-[320px] py-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  <p className="text-[19px] font-normal leading-[1.45] tracking-[-0.02em] text-[#0A0A0A] sm:text-[22px]">
                    &ldquo;{slide.quote}&rdquo;
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4">
                    <div>
                      <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                        {slide.role} — {slide.organization}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                        <span>{slide.period}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {slide.location}
                        </span>
                      </div>
                    </div>
                    <span className="rounded-full bg-black/[0.05] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#5E6E54]">
                      ★ {slide.tag}
                    </span>
                  </div>

                  <ul className="space-y-2 text-[14px] leading-relaxed text-neutral-600">
                    {slide.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0A0A0A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {slide.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-black/10 bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="border-t border-black/10 pt-5">
              <div className="mb-4 flex items-center gap-2">
                {EXPERIENCE_SLIDES.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`View ${item.organization}`}
                    onClick={() => {
                      soundEngine.playTick(540)
                      selectSlide(i)
                    }}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i === index ? 'w-10 bg-[#0A0A0A]' : 'w-3 bg-black/15 hover:bg-black/35'
                    }`}
                  />
                ))}
              </div>
              <p className="text-[14px] leading-relaxed text-neutral-600">
                Great software isn&apos;t finished at{' '}
                <code className="font-mono text-[12px] text-[#0A0A0A]">git push</code>. From
                international on-site delivery in Egypt to Vault-secured AWS deployments in Tunis, I
                engineer the full lifecycle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
