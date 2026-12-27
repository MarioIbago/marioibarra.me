import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { caption, shot, type Project } from '../content'
import { useSite } from '../store'

export function Gallery({ p }: { p: Project }) {
  const { t } = useSite()
  const [active, set] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const step = (by: number) => set((i) => (i + p.order.length + by) % p.order.length)
  const label = caption(p, active)
  useEffect(
    () => () => {
      document.documentElement.classList.remove('viewingShot')
    },
    [],
  )
  const previous = t('Captura anterior', 'Previous screenshot')
  const next = t('Siguiente captura', 'Next screenshot')
  function controls() {
    return (
      <>
        <button className="shotPrev" onClick={() => step(-1)} aria-label={previous}>
          <ChevronLeft />
        </button>
        <button className="shotNext" onClick={() => step(1)} aria-label={next}>
          <ChevronRight />
        </button>
      </>
    )
  }
  return (
    <div
      className="gallery"
      aria-label={t('Galería de', 'Screenshots of') + ' ' + p.name}
      role="group"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          step(e.key === 'ArrowRight' ? 1 : -1)
        }
      }}
      onTouchStart={(e) => {
        touch.current =
          e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null
      }}
      onTouchCancel={() => (touch.current = null)}
      onTouchEnd={(e) => {
        const start = touch.current
        touch.current = null
        if (!start) return
        const dx = e.changedTouches[0].clientX - start.x,
          dy = e.changedTouches[0].clientY - start.y
        if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx > 0 ? -1 : 1)
      }}
    >
      <div className="galleryStage">
        <button
          className="productShot"
          aria-label={t('Ampliar captura', 'Enlarge screenshot') + ' · ' + label}
          onClick={() => {
            dialog.current?.showModal()
            document.documentElement.classList.add('viewingShot')
          }}
        >
          <img
            src={shot(p, active)}
            key={active}
            alt={p.name + ' · ' + label}
            fetchPriority="high"
            width="1180"
            height="822"
          />
          <span>
            <Maximize2 />
          </span>
        </button>
        {controls()}
      </div>
      <div className="shotIndex">
        {p.order.map((n, i) => (
          <button
            key={n}
            onClick={() => set(i)}
            aria-label={t('Ver captura', 'View screenshot') + ' · ' + caption(p, i)}
            aria-pressed={active === i}
          >
            <img src={shot(p, i)} width="55" height="37" alt="" loading="lazy" />
            <span>{caption(p, i)}</span>
          </button>
        ))}
      </div>
      <p className="galleryCaption" aria-live="polite">
        {active + 1} / {p.order.length} · {label}
      </p>
      <dialog
        ref={dialog}
        aria-label={p.name + ' · ' + label}
        onClose={() => document.documentElement.classList.remove('viewingShot')}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close()
        }}
      >
        <button
          className="shotClose"
          aria-label={t('Cerrar', 'Close')}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <img src={shot(p, active)} alt={p.name + ' · ' + label} />
        <div className="shotControls">
          {controls()}
          <span aria-live="polite">
            {active + 1} / {p.order.length} · {label}
          </span>
        </div>
      </dialog>
    </div>
  )
}
