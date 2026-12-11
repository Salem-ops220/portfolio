import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE } from '../data/portfolio'
import { soundEngine } from '../utils/sound'

interface NavbarProps {
  activeSection: string
  onNavigate: (sectionId: string) => void
  isScrolled?: boolean
}

const NAV_ITEMS = [
  { id: 'hero', label: 'HOME' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'work', label: 'WORK' },
  { id: 'skills', label: 'STACK' },
  { id: 'services', label: 'CAPABILITIES' },
  { id: 'process', label: 'PROCESS' },
  { id: 'contact', label: 'CONTACT' },
]

export function Monogram({ className = 'h-7 w-7', inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="4"
        stroke={inverted ? '#FFFFFF' : '#0A0A0A'}
        strokeWidth="2.2"
      />
      <path
        d="M15.8 12.2C14.8 11.2 13.4 10.7 11.9 10.7C9.6 10.7 8.1 11.9 8.1 13.6C8.1 15.4 9.5 16.2 12 16.8C14.7 17.5 16.4 18.6 16.4 21.1C16.4 23.7 14.3 25.3 11.4 25.3C9.4 25.3 7.7 24.5 6.6 23.2"
        stroke={inverted ? '#FFFFFF' : '#0A0A0A'}
        strokeWidth="2.2"
        strokeLinecap="square"
      />
      <path
        d="M19.2 25L23.5 11H25.1L29.4 25M20.9 20.5H27.7"
        stroke={inverted ? '#FFFFFF' : '#0A0A0A'}
        strokeWidth="2.2"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function Navbar({ activeSection, onNavigate, isScrolled = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [soundOn, setSoundOn] = useState(() => soundEngine.isEnabled())

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleToggleSound = () => {
    const next = soundEngine.toggle()
    setSoundOn(next)
    if (next) soundEngine.playTick(680)
  }

  const handleLinkClick = (id: string) => {
    soundEngine.playTick(520)
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 h-14 text-[#0A0A0A] transition-all duration-300 ${
          isScrolled
            ? 'border-b border-black/[0.06] bg-[#FAFAFA]/85 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-10">
          {/* Left: Geometric SA monogram */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            data-cursor="HOME"
            aria-label="Scroll to top"
            className="flex items-center gap-2 transition-opacity hover:opacity-70"
          >
            <Monogram className="h-7 w-7" />
          </button>

          {/* Center: Crisp Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            data-cursor="TOP"
            className="absolute left-1/2 -translate-x-1/2 text-[15px] font-medium tracking-[-0.02em] transition-opacity hover:opacity-70"
          >
            {PROFILE.wordmark}
          </button>

          {/* Right: SOUND equalizer + MENU button */}
          <div className="flex items-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-pressed={soundOn}
              data-cursor={soundOn ? 'MUTE' : 'SOUND'}
              className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-70"
            >
              <span className="hidden sm:inline">SOUND</span>
              <span className="flex h-3.5 items-end gap-[2.5px]">
                <span
                  className={`w-[2px] origin-bottom bg-[#0A0A0A] transition-all ${
                    soundOn ? 'h-full eq-bar-1' : 'h-[40%] opacity-50'
                  }`}
                />
                <span
                  className={`w-[2px] origin-bottom bg-[#0A0A0A] transition-all ${
                    soundOn ? 'h-full eq-bar-2' : 'h-[65%] opacity-50'
                  }`}
                />
                <span
                  className={`w-[2px] origin-bottom bg-[#0A0A0A] transition-all ${
                    soundOn ? 'h-full eq-bar-3' : 'h-[35%] opacity-50'
                  }`}
                />
                <span
                  className={`w-[2px] origin-bottom bg-[#0A0A0A] transition-all ${
                    soundOn ? 'h-full eq-bar-4' : 'h-[55%] opacity-50'
                  }`}
                />
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playTick(600)
                setMenuOpen(true)
              }}
              aria-expanded={menuOpen}
              data-cursor="MENU"
              className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-65"
            >
              MENU
            </button>
          </div>
        </div>
      </header>

      {/* Floating Black Menu Dialog (CodeofSagar signature pattern) */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/20 backdrop-blur-[2px]"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              data-dark-surface="true"
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-4 top-4 z-[70] w-[calc(100vw-2rem)] max-w-[390px] sm:right-8 sm:top-6"
            >
              {/* Floating circular CLOSE button perched top-right */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTick(440)
                  setMenuOpen(false)
                }}
                data-cursor="CLOSE"
                className="absolute -right-2 -top-2 z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-[#080808] font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xl transition-transform hover:scale-105"
              >
                CLOSE
              </button>

              <div className="overflow-hidden rounded-[4px] border border-white/10 bg-[#080808] p-7 text-white shadow-[0_32px_80px_rgba(0,0,0,0.45)] sm:p-8">
                {/* Drawer Header */}
                <div className="mb-7 flex items-center gap-3">
                  <Monogram className="h-6 w-6" inverted />
                  <span className="text-[14px] font-medium tracking-[-0.02em] text-white/95">
                    {PROFILE.wordmark}
                  </span>
                </div>

                {/* Hairline-separated uppercase navigation links with active strikethrough */}
                <nav className="flex flex-col divide-y divide-white/10 border-y border-white/10">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleLinkClick(item.id)}
                        data-cursor="GO"
                        className="group flex items-center justify-between py-3.5 text-left transition-colors hover:text-white"
                      >
                        <span
                          className={`text-[22px] font-medium tracking-[-0.03em] transition-all sm:text-[24px] ${
                            isActive
                              ? 'text-white/45 line-through decoration-white/75 decoration-2'
                              : 'text-white group-hover:translate-x-1.5'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/35 transition-colors group-hover:text-white/80">
                          {isActive ? 'ACTIVE' : '↗'}
                        </span>
                      </button>
                    )
                  })}
                </nav>

                {/* Bottom utility row */}
                <div className="mt-7 space-y-5">
                  <div>
                    <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                      DIRECT EMAIL
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      data-cursor="MAIL"
                      className="inline-block border-b border-white/40 pb-0.5 text-[15px] font-medium text-white transition-colors hover:border-white"
                    >
                      {PROFILE.email}
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1 font-mono text-[11px] text-white/65">
                    <div className="flex items-center gap-4">
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="OPEN"
                        className="transition-colors hover:text-white"
                      >
                        LinkedIn
                      </a>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="OPEN"
                        className="transition-colors hover:text-white"
                      >
                        GitHub
                      </a>
                      <a
                        href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                        data-cursor="CALL"
                        className="transition-colors hover:text-white"
                      >
                        Phone
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleLinkClick('contact')}
                      className="text-white/45 transition-colors hover:text-white"
                    >
                      say hi
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
