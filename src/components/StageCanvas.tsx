import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ProjectCaseStudy } from '../data/portfolio'
import { CHAPTERS } from '../three/chapters'
import { Stage, type LightingMode } from '../three/Stage'

gsap.registerPlugin(ScrollTrigger)

interface StageCanvasProps {
  lightingMode: LightingMode
  stageRef: React.MutableRefObject<Stage | null>
  onProgress?: (percent: number) => void
  onReady?: () => void
  onSelectProject?: (project: ProjectCaseStudy) => void
  onFlipFinished?: () => void
}

export function StageCanvas({
  lightingMode,
  stageRef,
  onProgress,
  onReady,
  onSelectProject,
  onFlipFinished,
}: StageCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [webglFailed, setWebglFailed] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let stage: Stage | null = null
    try {
      stage = new Stage(container, {
        onProgress,
        onReady: () => {
          onReady?.()
          ScrollTrigger.refresh()
        },
        onError: () => {
          setWebglFailed(true)
          onReady?.()
        },
        onSelectProject,
        onFlipFinished,
      })
      stageRef.current = stage
    } catch {
      setWebglFailed(true)
      onReady?.()
      return
    }

    // Build GSAP ScrollTriggers across all 9 chapters (desktop pins + mobile plain scroll)
    const reduced = new URLSearchParams(window.location.search).get('reducedMotion') === '1'
    const mm = gsap.matchMedia()

    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean }
        const triggers: ScrollTrigger[] = []

        CHAPTERS.forEach((chapter) => {
          const el = document.getElementById(chapter.domId)
          if (!el) return

          const shouldPin = Boolean(isDesktop && !reduced && chapter.pin)

          const isContact = chapter.id === 'contact'
          const st = ScrollTrigger.create({
            trigger: el,
            start: shouldPin ? 'top top' : isContact ? 'top 78%' : 'top 55%',
            end: shouldPin
              ? chapter.pinSpacingEnd ?? '+=150%'
              : isContact
                ? 'bottom bottom'
                : 'bottom 45%',
            pin: shouldPin,
            pinSpacing: shouldPin,
            scrub: 1,
            onEnter: (self) => stage?.setChapter(chapter.id, self.progress),
            onEnterBack: (self) => stage?.setChapter(chapter.id, self.progress),
            onUpdate: (self) => {
              if (self.isActive) {
                stage?.setChapter(chapter.id, self.progress)
              }
            },
          })
          triggers.push(st)
        })

        return () => {
          triggers.forEach((t) => t.kill())
        }
      }
    )

    return () => {
      mm.revert()
      stage?.dispose()
      stageRef.current = null
    }
    // Callbacks and stageRef are stable lifecycle hooks
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    stageRef.current?.setLighting(lightingMode)
  }, [lightingMode, stageRef])

  if (webglFailed) return null

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    />
  )
}
