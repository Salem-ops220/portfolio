import { Pause, Play } from 'lucide-react'
import { soundEngine } from '../../utils/sound'

const CAPABILITY_PILLARS = [
  { title: '0 → 1 Websites', detail: 'Showcase your brand & work online' },
  { title: 'Booking & Payments', detail: 'Accounts, dashboards & Stripe' },
  { title: 'AI & 3D Experiences', detail: 'Assistants & interactive motion' },
  { title: 'Live Cloud Shipping', detail: 'Domain, SSL, Docker & AWS' },
]

interface ManifestoSectionProps {
  flipPlaying: boolean
  onToggleFlip: () => void
}

export function ManifestoSection({ flipPlaying, onToggleFlip }: ManifestoSectionProps) {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-t border-black/[0.06] py-20 sm:py-24"
    >
      {/* Top Row sits above the 3D avatar (z-10) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-start justify-between gap-6 px-5 sm:px-10">
        <div className="max-w-[430px] rounded-[4px] bg-white/75 p-4 backdrop-blur-sm">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            02 · ENGINEERING PHILOSOPHY
          </p>
          <p className="text-[15px] leading-[1.65] text-neutral-700 sm:text-[17px]">
            Your website should put your work in front of the right people and make them trust you
            in seconds. I handle everything from blank page to live domain — design, full-stack
            code, AI, and cloud shipping.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playTick(flipPlaying ? 480 : 640)
            onToggleFlip()
          }}
          aria-pressed={flipPlaying}
          data-cursor={flipPlaying ? 'IDLE' : 'FLIP'}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.15em] shadow-sm transition-all ${
            flipPlaying
              ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
              : 'border-black/15 bg-white/90 text-[#0A0A0A] backdrop-blur-sm hover:border-black'
          }`}
        >
          {flipPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          <span>{flipPlaying ? 'Return To Idle' : 'Play 3D Flip'}</span>
        </button>
      </div>

      {/* Massive Display Title rendered BEHIND the 3D StageCanvas (`z-0` vs StageCanvas `z-[1]`) just like codeofsagar! */}
      <div className="pointer-events-none relative z-0 my-6 flex min-h-[340px] items-center justify-center px-5 sm:min-h-[420px]">
        <h2 className="select-none text-center text-[clamp(3rem,10.5vw,9.4rem)] font-medium leading-[0.88] tracking-[-0.055em] text-[#0A0A0A]">
          Software
          <span className="block sm:inline"> Engineer.</span>
        </h2>
      </div>

      {/* Bottom Capability Pillars + Monospace Bar above the stage (z-10) */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] space-y-8 px-5 sm:px-10">
        <div className="ml-auto grid max-w-[640px] grid-cols-1 gap-x-8 gap-y-3 rounded-[4px] bg-white/80 p-4 backdrop-blur-sm sm:grid-cols-2">
          {CAPABILITY_PILLARS.map((item) => (
            <div key={item.title} className="flex flex-col border-t border-black/10 pt-2.5">
              <span className="text-[15px] font-medium text-[#0A0A0A]">{item.title}</span>
              <span className="font-mono text-[11px] text-neutral-500">· {item.detail}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-black/15 bg-[#FAFAFA]/80 pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 backdrop-blur-sm sm:grid-cols-3 sm:text-[11px]">
          <span>0 → LIVE WEBSITE SHIPPING</span>
          <span className="sm:text-center">BASED IN TUNISIA</span>
          <span className="sm:text-right">CLIENTS &amp; TEAMS WORLDWIDE</span>
        </div>
      </div>
    </section>
  )
}
