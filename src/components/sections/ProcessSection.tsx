import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROCESS_STEPS } from '../../data/portfolio'
import { soundEngine } from '../../utils/sound'

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const step = PROCESS_STEPS[activeIndex]

  return (
    <section
      id="process"
      className="relative z-10 border-t border-black/[0.06] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Top-left heading */}
        <div className="mb-14 lg:mb-20">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            07 · FROM 0 TO SHIPPED LIVE
          </p>
          <h2 className="text-[clamp(2.3rem,5vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.04em] text-[#0A0A0A]">
            How We Launch Your Site.
          </h2>
        </div>

        {/* Split Layout: Left/Center 16:9 Live HUD Film Stage + Right 4-Step Accordion Tabs */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <figure
              data-dark-surface="true"
              className="relative aspect-video w-full overflow-hidden rounded-[4px] border border-black/15 bg-[#0A0C0B] p-6 text-white shadow-[0_28px_70px_rgba(0,0,0,0.16)] sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32 }}
                  className="relative z-10 flex h-full flex-col justify-between"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="flex items-center gap-2 text-[#86B378]">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-[#86B378]" />
                      INITIALIZING SOURCE · {step.hudTitle}
                    </span>
                    <span className="text-white/50">{step.hudStatus}</span>
                  </div>

                  <div className="my-auto space-y-2.5 py-4 font-mono text-[11px] sm:text-[13px]">
                    {step.hudLines.map((line, i) => (
                      <motion.div
                        key={line}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.08 }}
                        className={`leading-relaxed ${
                          line.startsWith('$')
                            ? 'text-white'
                            : line.startsWith('✓')
                              ? 'text-[#A7D397]'
                              : 'text-white/80'
                        }`}
                      >
                        {line}
                      </motion.div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-3 border-t border-white/15 pt-3.5 font-mono">
                    {step.metrics.map((m) => (
                      <div key={m.key}>
                        <span className="block text-[9px] uppercase tracking-[0.16em] text-white/40">
                          {m.key}
                        </span>
                        <span className="text-[11px] font-bold text-white sm:text-[12px]">
                          {m.val}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </figure>

            <p className="max-w-[520px] rounded bg-white/80 p-3 text-[15px] leading-[1.65] text-neutral-600 backdrop-blur-sm">
              You bring the idea or the work you want people to see. I plan the layout, write the
              frontend and backend, test everything, and ship it live on your domain with HTTPS and
              cloud hosting.
            </p>
          </div>

          <div className="divide-y divide-black/12 rounded-[4px] border-y border-black/12 bg-white/85 px-5 backdrop-blur-md lg:col-span-5">
            {PROCESS_STEPS.map((item, idx) => {
              const isSelected = idx === activeIndex
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    data-cursor={item.label.toUpperCase()}
                    onClick={() => {
                      soundEngine.playTick(520 + idx * 60)
                      setActiveIndex(idx)
                    }}
                    className="flex w-full items-center justify-between text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] text-neutral-400">0{idx + 1}</span>
                      <span
                        className={`text-[28px] font-medium tracking-[-0.03em] transition-colors sm:text-[34px] ${
                          isSelected ? 'text-[#0A0A0A]' : 'text-neutral-300 hover:text-neutral-700'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-all ${
                        isSelected ? 'scale-100 bg-[#5E6E54]' : 'scale-75 bg-black/15'
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-9 pt-3">
                          <span className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#5E6E54]">
                            {item.code}
                          </span>
                          <p className="text-[15px] leading-[1.6] text-neutral-600">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
