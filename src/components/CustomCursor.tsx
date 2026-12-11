import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const [label, setLabel] = useState<string>('')
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [inverted, setInverted] = useState(false)

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches
    if (!isFine) return

    document.body.classList.add('has-custom-cursor')

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const target = { x: pos.x, y: pos.y }
    let rafId = 0

    const syncHoverState = (x: number, y: number) => {
      const el = document.elementFromPoint(x, y) as HTMLElement | null
      const cursorTarget = el?.closest('[data-cursor]') as HTMLElement | null
      const darkZone = el?.closest('[data-dark-surface="true"]')

      setLabel(cursorTarget?.getAttribute('data-cursor') || '')
      setInverted(Boolean(darkZone))
    }

    const onMouseMove = (e: MouseEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      setVisible(true)
      syncHoverState(e.clientX, e.clientY)
    }

    const onScrollOrClick = () => {
      syncHoverState(target.x, target.y)
      window.setTimeout(() => syncHoverState(target.x, target.y), 60)
    }

    const onMouseDown = () => setPressed(true)
    const onMouseUp = () => {
      setPressed(false)
      onScrollOrClick()
    }
    const onMouseLeave = () => {
      setVisible(false)
      setLabel('')
    }

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.2
      pos.y += (target.y - pos.y) * 0.2
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('scroll', onScrollOrClick, { passive: true })
    window.addEventListener('click', onScrollOrClick, { passive: true })
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
    document.addEventListener('mouseleave', onMouseLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScrollOrClick)
      window.removeEventListener('click', onScrollOrClick)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseleave', onMouseLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const hasLabel = label.length > 0

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.2s ease',
      }}
    >
      <div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-all duration-200 ease-out ${
          inverted
            ? 'bg-white text-[#0A0A0A] shadow-[0_8px_24px_rgba(0,0,0,0.4)]'
            : 'bg-[#0A0A0A] text-white shadow-[0_8px_24px_rgba(10,10,10,0.22)]'
        }`}
        style={{
          width: hasLabel ? 72 : pressed ? 11 : 15,
          height: hasLabel ? 72 : pressed ? 11 : 15,
          transform: `translate(-50%, -50%) scale(${pressed ? 0.9 : 1})`,
        }}
      >
        {hasLabel && <span className="px-1 text-center leading-tight">{label}</span>}
      </div>
    </div>
  )
}
