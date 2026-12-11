import { useState } from 'react'
import { soundEngine } from '../../utils/sound'

const PIPELINE_STAGES = [
  { id: '01', name: 'INSTALL', detail: 'Frozen lockfile + cached Alpine layers', duration: '11s' },
  { id: '02', name: 'LINT & TSC', detail: 'Strict TypeScript + ESLint quality gates', duration: '9s' },
  { id: '03', name: 'TEST SUITE', detail: '135 Jest, Vitest & RTL automated suites', duration: '34s' },
  { id: '04', name: 'VAULT KV2', detail: 'GitLab OIDC/JWT dynamic secrets injection', duration: '4s' },
  { id: '05', name: 'DOCKER → AWS', detail: 'DinD build → Nexus 3 → AWS EC2 via SSM', duration: '28s' },
]

export function CraftSection() {
  const [activeStage, setActiveStage] = useState(2)

  return (
    <section
      id="craft"
      className="relative z-10 overflow-hidden border-t border-black/[0.06] py-24 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Diagonal Top-Left Display Phrase */}
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            06 · END-TO-END OWNERSHIP
          </p>
          <h2 className="text-[clamp(3.2rem,8.5vw,8rem)] font-medium leading-[0.88] tracking-[-0.05em] text-[#0A0A0A]">
            Where Code
            <span className="sr-only"> Meets Cloud.</span>
          </h2>
        </div>

        {/* Open Top-Down 3D Sketchbook Camera Window */}
        <div aria-hidden="true" className="pointer-events-none h-[200px] w-full sm:h-[250px]" />

        {/* Interactive Architectural Blueprint Card */}
        <div className="mb-12 rounded-[6px] border border-black/12 bg-white/90 p-6 shadow-[0_28px_70px_rgba(10,10,10,0.06)] backdrop-blur-md sm:mb-16 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
            <span>BLUEPRINT · 5-STAGE PRODUCTION PIPELINE</span>
            <span className="text-[#5E6E54]">● ALL STAGES AUTOMATED</span>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
            {PIPELINE_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStage
              const isCompleted = idx <= activeStage
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTick(500 + idx * 55)
                    setActiveStage(idx)
                  }}
                  data-cursor={`STAGE ${stage.id}`}
                  className={`flex flex-col justify-between rounded-[4px] border p-4 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white shadow-lg'
                      : isCompleted
                        ? 'border-[#5E6E54]/40 bg-[#5E6E54]/[0.06] text-[#0A0A0A] hover:border-[#0A0A0A]'
                        : 'border-black/10 bg-[#FAFAFA] text-neutral-600 hover:border-black/30'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className={isSelected ? 'text-[#86B378]' : 'text-neutral-400'}>
                      {stage.id}
                    </span>
                    <span className={isSelected ? 'text-white/60' : 'text-neutral-400'}>
                      {stage.duration}
                    </span>
                  </div>
                  <div className="my-4">
                    <span className="block font-mono text-[12px] font-bold tracking-[0.08em]">
                      {stage.name}
                    </span>
                    <span
                      className={`mt-1.5 block text-[12px] leading-snug ${
                        isSelected ? 'text-white/75' : 'text-neutral-500'
                      }`}
                    >
                      {stage.detail}
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-current/15">
                    <div
                      className={`h-full transition-all duration-500 ${
                        isSelected
                          ? 'w-full bg-[#86B378]'
                          : isCompleted
                            ? 'w-full bg-[#5E6E54]'
                            : 'w-1/4 bg-black/20'
                      }`}
                    />
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Bottom-Left Manifesto + Diagonal Bottom-Right Display Phrase */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <p className="max-w-[440px] rounded bg-white/80 p-3 text-[15px] leading-[1.65] text-neutral-700 backdrop-blur-sm sm:text-[17px] lg:col-span-5">
            I design the relational schema, craft the React interface, author the 135 automated
            tests, and harden the Docker &amp; Vault pipeline myself. What passes CI is exactly what
            runs in production.
          </p>

          <div className="lg:col-span-7 lg:text-right">
            <span
              aria-hidden="true"
              className="block text-[clamp(3.2rem,8.5vw,8rem)] font-medium leading-[0.88] tracking-[-0.05em] text-[#0A0A0A]"
            >
              Meets Cloud.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
