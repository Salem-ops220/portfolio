import { useEffect, useState } from 'react'
import { ArrowUp, Check, Copy, Mail } from 'lucide-react'
import { PROFILE } from '../../data/portfolio'
import { Monogram } from '../Navbar'
import { soundEngine } from '../../utils/sound'

interface FooterSectionProps {
  onNavigate: (id: string) => void
}

function formatTunisTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '12:00'
  }
}

export function FooterSection({ onNavigate }: FooterSectionProps) {
  const [localTime, setLocalTime] = useState<string>(formatTunisTime)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => {
      setLocalTime(formatTunisTime())
    }, 15_000)
    return () => window.clearInterval(id)
  }, [])

  const handleCopyEmail = async () => {
    soundEngine.playTick(660)
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <footer id="contact" className="relative mt-12">
      {/* Atmospheric Blue Cloudy Sky Backdrop placed at z-0 BEHIND StageCanvas (`z-[1]`) so Salem stands in front of the sky waving goodbye! */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-b from-transparent via-[#B8D7F2]/85 to-[#7FB3E3]"
      >
        <div
          className="absolute inset-x-0 top-12 h-72 opacity-85"
          style={{
            background:
              'radial-gradient(ellipse 46% 36% at 22% 45%, rgba(255,255,255,0.9) 0%, transparent 72%), radial-gradient(ellipse 52% 42% at 74% 38%, rgba(255,255,255,0.88) 0%, transparent 72%), radial-gradient(ellipse 38% 30% at 50% 65%, rgba(255,255,255,0.78) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Open Sky Terrace Window for Waving 3D Salem (`wave.fbx`) */}
      <div className="pointer-events-none relative z-10 mx-auto flex h-[240px] max-w-[1440px] items-end justify-start px-6 pb-6 sm:h-[300px] sm:px-12">
        <span className="rounded-full bg-white/85 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#0A0A0A] shadow-sm backdrop-blur-sm">
          THANKS FOR VISITING · LET&apos;S BUILD TOGETHER
        </span>
      </div>

      {/* Sharp-Edged Full-Width Black Footer Container (`z-10` above StageCanvas) */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8">
        <div
          data-dark-surface="true"
          className="relative overflow-hidden bg-[#050505] px-6 pb-10 pt-14 text-white shadow-[0_-24px_80px_rgba(0,0,0,0.22)] sm:px-12 sm:pt-20 lg:px-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 right-4 select-none text-[clamp(8rem,24vw,22rem)] font-bold leading-none tracking-[-0.06em] text-white/[0.03]"
          >
            Hello
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-10 pb-14 lg:grid-cols-12 lg:items-end lg:pb-16">
            <div className="lg:col-span-6">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
                Still scrolling? Good sign.
              </p>
              <h2 className="text-[clamp(2.4rem,5.2vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.045em] text-white">
                Got A Website
                <br />
                In Mind?
              </h2>
              <p className="mt-4 max-w-[440px] text-[14px] leading-relaxed text-white/60">
                Need a custom site built from 0 to live launch so people can discover your work, or
                looking for a Full-Stack &amp; DevOps engineer? Let&apos;s ship it.
              </p>
            </div>

            <div className="flex flex-col items-start lg:col-span-6 lg:items-end lg:text-right">
              <span className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                Email me
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor={copied ? 'COPIED' : 'COPY'}
                  className="group inline-flex items-center gap-3 border-b-2 border-white/40 pb-1 text-[clamp(1.35rem,3vw,2.35rem)] font-medium tracking-[-0.03em] text-white transition-colors hover:border-white"
                >
                  <span>{PROFILE.email}</span>
                  {copied ? (
                    <Check className="h-5 w-5 text-[#86B378]" />
                  ) : (
                    <Copy className="h-5 w-5 text-white/45 transition-colors group-hover:text-white" />
                  )}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-[13px] text-white/55">
                <a
                  href={`mailto:${PROFILE.email}`}
                  data-cursor="MAIL"
                  className="inline-flex items-center gap-1.5 text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open mail app
                </a>
                <span>·</span>
                <a
                  href={PROFILE.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="WHATSAPP"
                  className="text-[#86B378] underline decoration-[#86B378]/40 underline-offset-4 hover:text-white"
                >
                  WhatsApp ↗
                </a>
                <span>·</span>
                <span>{PROFILE.phone}</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-8 border-y border-white/12 py-10 md:grid-cols-4">
            <div>
              <h3 className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                PAGES
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[14px] text-white/75">
                {[
                  ['hero', 'Home'],
                  ['experience', 'Experience'],
                  ['work', 'Work'],
                  ['skills', 'Stack'],
                  ['services', 'Capabilities'],
                  ['process', 'Process'],
                ].map(([id, label]) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playTick(500)
                        onNavigate(id)
                      }}
                      data-cursor="GO"
                      className="transition-colors hover:text-white"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                SOCIAL
              </h3>
              <ul className="space-y-2.5 text-[14px] text-white/75">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="OPEN"
                    className="transition-colors hover:text-white"
                  >
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="OPEN"
                    className="transition-colors hover:text-white"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    data-cursor="MAIL"
                    className="transition-colors hover:text-white"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    data-cursor="CALL"
                    className="transition-colors hover:text-white"
                  >
                    {PROFILE.phone}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                LOCAL TIME
              </h3>
              <p className="text-[16px] font-medium text-white">{localTime} in Tunis</p>
              <p className="mt-1 font-mono text-[11px] text-white/45">
                {PROFILE.gmtOffset} · Tunisia
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                STATUS
              </h3>
              <div className="flex items-start gap-2.5">
                <span className="pulse-sage mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#86B378]" />
                <div>
                  <p className="text-[14px] font-medium leading-snug text-white">
                    Open for Client Projects &amp; 2027 PFE
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
                    0 → LIVE SHIPPING · WORLDWIDE
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-8 text-[13px] text-white/55">
            <div className="flex items-center gap-3">
              <Monogram className="h-6 w-6" inverted />
              <span>© 2026 {PROFILE.name}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playTick(680)
                onNavigate('hero')
              }}
              data-cursor="TOP"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-white"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
