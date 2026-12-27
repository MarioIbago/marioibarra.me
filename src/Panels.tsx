import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, Heart, LayoutGrid, Maximize2, Minimize2 } from 'lucide-react'
import { useSite, type Panel } from './store'
import { designs, two } from './content'

export function Dock() {
  const { t, v, select, show, fav, like } = useSite()
  const [mini, toggle] = useState(false)
  if (mini)
    return (
      <button
        className="restore"
        aria-label={t('Mostrar selector', 'Show picker')}
        onClick={() => toggle(false)}
      >
        <Minimize2 />
      </button>
    )
  return (
    <aside className="dock" aria-label={t('Selector de diseño', 'Design picker')}>
      <button
        className="openGrid"
        title={t('Comparar los 10 diseños', 'Compare all 10 designs')}
        aria-label={t('Comparar los 10 diseños', 'Compare all 10 designs')}
        onClick={() => show('designs')}
      >
        <LayoutGrid />
      </button>
      <button
        aria-label={t('Diseño anterior', 'Previous design')}
        onClick={() => select(v === 1 ? 10 : v - 1)}
      >
        <ChevronLeft />
      </button>
      <button className="current" onClick={() => show('designs')}>
        <span>{two(v)} / 10</span> {designs[v - 1]}
      </button>
      <button
        aria-label={t('Siguiente diseño', 'Next design')}
        onClick={() => select((v % 10) + 1)}
      >
        <ChevronRight />
      </button>
      <button
        className="love"
        aria-label={t('Favorito', 'Favorite')}
        aria-pressed={fav.includes(v)}
        onClick={() => like(v)}
      >
        <Heart />
      </button>
      <button
        title={t('Ocultar selector', 'Hide picker')}
        aria-label={t('Ocultar selector', 'Hide picker')}
        onClick={() => toggle(true)}
      >
        <Maximize2 />
      </button>
    </aside>
  )
}
function Collection() {
  const { t, v, select, fav, like, journal, c } = useSite()
  const [isBlog, setBlog] = useState(journal)
  const [only, set] = useState(false)
  const [mobile, setMobile] = useState(() => window.innerWidth < 640)
  return (
    <div className="collection">
      <h2 id="panelTitle">{t('Elige tu diseño', 'Pick a design')}</h2>
      <div className="pickerControls">
        <div className="choices choosePage">
          <button aria-pressed={!isBlog} onClick={() => setBlog(false)}>
            {t('Portadas', 'Homepages')}
          </button>
          <button aria-pressed={isBlog} onClick={() => setBlog(true)}>
            {c.notes}
          </button>
        </div>
        <div className="choices">
          <button aria-pressed={!mobile} onClick={() => setMobile(false)}>
            {t('Escritorio', 'Desktop')}
          </button>
          <button aria-pressed={mobile} onClick={() => setMobile(true)}>
            {t('Móvil', 'Mobile')}
          </button>
          <button aria-pressed={only} onClick={() => set(!only)}>
            <Heart />
            {t('Favoritos', 'Favorites')} · {fav.length}
          </button>
        </div>
      </div>
      {only && fav.length === 0 && (
        <p>
          {t(
            'Marca con el corazón los diseños que quieras comparar.',
            'Use the heart to save designs for comparison.',
          )}
        </p>
      )}
      <div className={'tiles ' + (mobile ? 'phones' : '')}>
        {designs.map((name, i) =>
          only && !fav.includes(i + 1) ? null : (
            <div className="tile" key={name}>
              <button
                aria-current={i + 1 === v && journal === isBlog}
                onClick={() => select(i + 1, isBlog)}
              >
                <img
                  src={'/looks/' + (isBlog ? 'b' : '') + (mobile ? 'm' : 'd') + (i + 1) + '.webp'}
                  alt=""
                />
                <span>
                  {two(i + 1)} · {name}
                </span>
              </button>
              <button
                className="love"
                aria-label={t('Favorito', 'Favorite') + ' ' + name}
                aria-pressed={fav.includes(i + 1)}
                onClick={() => like(i + 1)}
              >
                <Heart />
              </button>
            </div>
          ),
        )}
      </div>
    </div>
  )
}
export function Overlay({ panel }: { panel: NonNullable<Panel> }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { c, show, t } = useSite()
  useEffect(() => {
    const node = ref.current!
    const last = document.activeElement as HTMLElement
    node.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      node.close()
      document.body.style.overflow = ''
      last?.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="panelTitle"
      className={'modal ' + (panel === 'designs' ? 'wide' : '')}
      onClick={(e) => {
        if (e.target === ref.current) show(null)
      }}
      onCancel={() => show(null)}
    >
      <div className="modalBody">
        <button className="close" aria-label={c.close} onClick={() => show(null)}>
          <X />
        </button>
        <Collection />
      </div>
    </dialog>
  )
}
