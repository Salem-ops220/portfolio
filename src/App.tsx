import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import type { ProjectCaseStudy } from './data/portfolio'
import { GridLines } from './components/GridLines'
import { CustomCursor } from './components/CustomCursor'
import { Navbar } from './components/Navbar'
import { StageCanvas } from './components/StageCanvas'
import { HeroSection } from './components/sections/HeroSection'
import { ExperienceSection } from './components/sections/ExperienceSection'
import { ManifestoSection } from './components/sections/ManifestoSection'
import { WorkSection } from './components/sections/WorkSection'
import { TechShowcaseSection } from './components/sections/TechShowcaseSection'
import { ServicesSection } from './components/sections/ServicesSection'
import { CraftSection } from './components/sections/CraftSection'
import { ProcessSection } from './components/sections/ProcessSection'
import { FooterSection } from './components/sections/FooterSection'
import type { LightingMode, Stage } from './three/Stage'
import { soundEngine } from './utils/sound'

gsap.registerPlugin(ScrollTrigger)

const SECTION_IDS = [
  'hero',
  'experience',
  'about',
  'work',
  'skills',
  'services',
  'craft',
  'process',
  'contact',
]

const PAPER_BG: Record<LightingMode, string> = {
  day: 'bg-[#FAFAFA]',
  sunset: 'bg-[#FBF6F1]',
  night: 'bg-[#F2F4F8]',
}

export function App() {
  const [lightingMode, setLightingMode] = useState<LightingMode>('day')
  const [activeSection, setActiveSection] = useState('hero')
  const [isScrolled, setIsScrolled] = useState(false)
  const [loadProgress, setLoadProgress] = useState(0)
  const [preloaderDone, setPreloaderDone] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null)
  const [flipPlaying, setFlipPlaying] = useState(false)

  const lenisRef = useRef<Lenis | null>(null)
  const stageRef = useRef<Stage | null>(null)

  // Safety timeout so preloader never blocks content even on slow networks
  useEffect(() => {
    const fallback = window.setTimeout(() => setPreloaderDone(true), 3200)
    return () => window.clearTimeout(fallback)
  }, [])

  // Smooth scrolling via Lenis synced with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Global tactile click soundtrack anywhere inside the website
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      const target = e.target as HTMLElement | null
      const isInteractive = Boolean(
        target?.closest('button, a, [role="button"], [role="tab"], input, select')
      )
      soundEngine.playClick(isInteractive)
    }
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    return () => window.removeEventListener('pointerdown', onPointerDown)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.05 }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.2 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleToggleFlip = useCallback(() => {
    if (flipPlaying) {
      stageRef.current?.stopFlip()
      setFlipPlaying(false)
    } else {
      stageRef.current?.playFlipOnce()
      setFlipPlaying(true)
    }
  }, [flipPlaying])

  return (
    <div className="relative min-h-screen text-[#0A0A0A]">
      {/* Fixed Editorial Paper Backdrop sitting behind the single 3D StageCanvas */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 -z-10 transition-colors duration-700 ${PAPER_BG[lightingMode]}`}
      />

      {/* Atmospheric Preloader driven by THREE.LoadingManager % */}
      <AnimatePresence>
        {!preloaderDone && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-b from-[#DCEBFB] via-[#EEF5FC] to-[#FAFAFA]"
          >
            <div className="flex w-52 flex-col items-center gap-3">
              <div className="flex w-full items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#0A0A0A]">
                <span>SALEM AJIMI</span>
                <span>{loadProgress}%</span>
              </div>
              <div className="h-[2px] w-full overflow-hidden bg-[#0A0A0A]/15">
                <div
                  className="h-full bg-[#0A0A0A] transition-all duration-200 ease-out"
                  style={{ width: `${Math.max(loadProgress, 12)}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <GridLines />

      {/* Single Persistent Full-Screen 3D WebGL Stage (`z-[1]`) */}
      <StageCanvas
        lightingMode={lightingMode}
        stageRef={stageRef}
        onProgress={setLoadProgress}
        onReady={() => setPreloaderDone(true)}
        onSelectProject={(project) => {
          soundEngine.playTick(600)
          setSelectedProject(project)
        }}
        onFlipFinished={() => setFlipPlaying(false)}
      />

      <CustomCursor />
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        isScrolled={isScrolled}
      />

      <main>
        <HeroSection
          lightingMode={lightingMode}
          onLightingChange={setLightingMode}
          onNavigate={scrollToSection}
        />
        <ExperienceSection
          onSlideChange={(idx) => stageRef.current?.nudgeExperienceSlide(idx)}
        />
        <ManifestoSection flipPlaying={flipPlaying} onToggleFlip={handleToggleFlip} />
        <WorkSection
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <TechShowcaseSection />
        <ServicesSection
          onNavigate={scrollToSection}
          onHoverService={(idx) => stageRef.current?.setHoveredService(idx)}
        />
        <CraftSection />
        <ProcessSection />
      </main>

      <FooterSection onNavigate={scrollToSection} />
      <Analytics />
    </div>
  )
}

export default App
