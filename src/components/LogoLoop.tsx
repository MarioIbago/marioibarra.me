import { memo, useRef, useState, useEffect, useLayoutEffect, type ReactNode } from 'react'

// Horizontal, inline SVG adaptation of the supplied LogoLoop.
type LogoItem = { node: ReactNode; title: string }
interface LogoLoopProps {
  logos: LogoItem[]
  speed: number
  paused: boolean
  ariaLabel: string
}

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

const SMOOTH_TAU = 0.25
const GLIDE_TAU = 0.8
const DRAG_THRESHOLD = 6
const MAX_FLING = 480
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const smootherstep = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)

const fadeMask = (size: number, vertical: boolean) => {
  const span = clamp(size, 0, 0.5) * 100
  if (span <= 0) return undefined
  const stops: string[] = []
  for (let i = 0; i <= 12; i++) {
    stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${((span * i) / 12).toFixed(3)}%`)
  }
  for (let i = 12; i >= 0; i--) {
    stops.push(
      `rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${(100 - (span * i) / 12).toFixed(3)}%`,
    )
  }
  return `linear-gradient(${vertical ? 'to bottom' : 'to right'}, ${stops.join(', ')})`
}

const mask = fadeMask(0.094, false)

export const LogoLoop = memo(function LogoLoop({ logos, speed, paused, ariaLabel }: LogoLoopProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [copies, setCopies] = useState(1)
  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current!,
      track = trackRef.current!
    const list = track.firstElementChild as HTMLUListElement
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let period = 0,
      offset = 0,
      velocity = 0,
      raf = 0,
      last = 0,
      hovered = false,
      visible = !('IntersectionObserver' in window)
    let drag: {
      id: number
      x: number
      start: number
      lastX: number
      lastT: number
      active: boolean
    } | null = null
    function wrap(x: number) {
      return period ? ((x % period) + period) % period : 0
    }
    function frame(now: number) {
      raf = 0
      if (!visible || !period || paused || motion.matches || document.hidden) return
      const dt = last ? clamp((now - last) / 1000, 0, 0.1) : 0
      last = now
      if (!drag) {
        const target = hovered ? 0 : speed
        const tau = Math.abs(velocity) > speed * 1.5 ? GLIDE_TAU : SMOOTH_TAU
        velocity += (target - velocity) * (1 - Math.exp(-dt / tau))
        if (Math.abs(velocity - target) < 0.01) velocity = target
        offset = wrap(offset + velocity * dt)
      }
      track.style.transform = 'translate3d(' + (-offset).toFixed(2) + 'px,0,0)'
      if (!drag && (velocity || !hovered)) raf = requestAnimationFrame(frame)
    }
    function wake() {
      if (!raf) {
        last = 0
        raf = requestAnimationFrame(frame)
      }
    }
    function measure() {
      const fixed = paused || motion.matches
      root.toggleAttribute('data-running', !fixed)
      track.style.transform = ''
      period = fixed ? 0 : list.getBoundingClientRect().width
      offset = wrap(offset)
      setCopies(period ? Math.max(2, 1 + Math.ceil(root.clientWidth / period)) : 1)
      wake()
    }
    const enter = (e: PointerEvent) => {
      hovered = e.pointerType !== 'touch'
      wake()
    }
    const leave = () => {
      hovered = false
      wake()
    }
    function down(e: PointerEvent) {
      if (!period || !e.isPrimary || e.button !== 0) return
      root.setPointerCapture(e.pointerId)
      drag = {
        id: e.pointerId,
        x: e.clientX,
        start: offset,
        lastX: e.clientX,
        lastT: performance.now(),
        active: false,
      }
      velocity = 0
    }
    function move(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId) return
      const dx = e.clientX - drag.x
      if (!drag.active) {
        if (Math.abs(dx) < DRAG_THRESHOLD) return
        drag.active = true
      }
      const now = performance.now()
      velocity = clamp(
        ((drag.lastX - e.clientX) * 1000) / Math.max(now - drag.lastT, 1),
        -MAX_FLING,
        MAX_FLING,
      )
      drag.lastX = e.clientX
      drag.lastT = now
      offset = wrap(drag.start - dx)
      wake()
    }
    function end(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId) return
      if (hovered || performance.now() - drag.lastT > 100) velocity = 0
      drag = null
      wake()
    }
    const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    const view =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            wake()
          })
        : null
    view?.observe(root)
    resize?.observe(root)
    resize?.observe(list)
    root.addEventListener('pointerenter', enter)
    root.addEventListener('pointerleave', leave)
    root.addEventListener('pointerdown', down)
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerup', end)
    root.addEventListener('pointercancel', end)
    root.addEventListener('lostpointercapture', end)
    motion.addEventListener?.('change', measure)
    document.addEventListener('visibilitychange', wake)
    if (!resize) window.addEventListener('resize', measure)
    measure()
    return () => {
      resize?.disconnect()
      view?.disconnect()
      cancelAnimationFrame(raf)
      root.removeEventListener('pointerenter', enter)
      root.removeEventListener('pointerleave', leave)
      root.removeEventListener('pointerdown', down)
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerup', end)
      root.removeEventListener('pointercancel', end)
      root.removeEventListener('lostpointercapture', end)
      motion.removeEventListener?.('change', measure)
      document.removeEventListener('visibilitychange', wake)
      window.removeEventListener('resize', measure)
    }
  }, [speed, paused])
  return (
    <div
      ref={rootRef}
      className="logoloop"
      style={{ '--loop-mask': mask } as React.CSSProperties}
      role="region"
      aria-label={ariaLabel}
    >
      <div className="logoloop__track" ref={trackRef}>
        {Array.from({ length: copies }, (_, copy) => (
          <ul key={copy} className="logoloop__list" role="list" aria-hidden={copy > 0 || undefined}>
            {logos.map((item) => (
              <li className="logoloop__item" key={item.title}>
                <span className="logoloop__node">{item.node}</span>
                <span className="logoloop__label">{item.title}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
})
