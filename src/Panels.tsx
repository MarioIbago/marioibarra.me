import { useEffect, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Mail,
  Download,
  Link2,
  X,
  Check,
  Heart,
  LayoutGrid,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  Video,
} from 'lucide-react'
import { useSite, type Panel } from './store'
import { designs, mail, caption, shot, two, type Project, type Post } from './content'
import { CopyEmail } from './Sections'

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
  const { t, v, select, fav, like } = useSite()
  const [only, set] = useState(false)
  const [mobile, setMobile] = useState(false)
  return (
    <div className="collection">
      <h2 id="panelTitle">{t('Elige tu diseño', 'Pick a design')}</h2>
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
              <button aria-current={i + 1 === v} onClick={() => select(i + 1)}>
                <img src={'/looks/' + (mobile ? 'm' : 'd') + (i + 1) + '.webp'} alt="" />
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
function ProjectPanel({ p }: { p: Project }) {
  const { t } = useSite()
  const [index, set] = useState(0),
    [zoom, expand] = useState(false)
  const change = (n: number) => {
    set((n + 3) % 3)
    expand(false)
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft') change(index - 1)
      if (e.key === 'ArrowRight') change(index + 1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [index])
  return (
    <>
      <h2 id="panelTitle">{p.name}</h2>
      <p>{p.lead}</p>
      <div className={'shot ' + (zoom ? 'zoom' : '')} style={{ backgroundColor: p.color }}>
        <button
          aria-label={t('Ampliar o reducir captura', 'Toggle zoom')}
          onClick={() => expand(!zoom)}
        >
          <img src={shot(p, index)} alt={caption(p, index)} />
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
      </div>
      <div className="paging">
        <button
          aria-label={t('Captura anterior', 'Previous image')}
          onClick={() => change(index - 1)}
        >
          <ChevronLeft />
        </button>
        <span aria-live="polite">
          {index + 1} / 3 · {caption(p, index)}
        </span>
        <button aria-label={t('Siguiente captura', 'Next image')} onClick={() => change(index + 1)}>
          <ChevronRight />
        </button>
      </div>
      <p>{p.body}</p>
      <ul className="tags">
        {p.tech.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {p.url && (
        <a href={p.url} target="_blank" rel="noreferrer" className="primary">
          <Link2 />
          {t('Visitar', 'Visit')} {p.name}
        </a>
      )}
    </>
  )
}
function Read({ post }: { post: Post }) {
  const { t } = useSite()
  const [copied, setCopied] = useState(false)
  const [fallback, setFallback] = useState('')
  async function copyPost() {
    const u = new URL(window.location.href)
    u.hash = ''
    u.searchParams.set('view', 'clean')
    try {
      await navigator.clipboard.writeText(u.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      setFallback(u.href)
    }
  }
  return (
    <article className="reader">
      <h2 id="panelTitle">{post.title}</h2>
      <p>
        <strong>{post.intro}</strong>
      </p>
      {post.video && (
        <a className="primary" href={post.video} target="_blank" rel="noreferrer">
          <Video />
          {t('Ver video', 'Watch video')}
        </a>
      )}
      <p>{post.paragraphs[0]}</p>
      <p>{post.paragraphs[1]}</p>
      <pre>{post.command}</pre>
      <p>{post.paragraphs[2]}</p>
      <div className="actions">
        <a className="primary" download href={'/code/' + post.file}>
          <Download />
          {t('Descargar', 'Download')} {post.file}
        </a>
        <button onClick={copyPost}>
          {copied ? <Check /> : <Link2 />}
          {copied ? t('Copiado', 'Copied') : t('Copiar enlace', 'Copy link')}
        </button>
      </div>
      {fallback && <p className="fallback">{fallback}</p>}
    </article>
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
        {panel === 'designs' ? (
          <Collection />
        ) : panel === 'contact' ? (
          <>
            <h2 id="panelTitle">{c.talk}</h2>
            <p>
              {t(
                'Cuéntame qué proceso quieres mejorar, cómo lo haces hoy y qué te gustaría conseguir.',
                'Tell me which process you want to improve, how it works today and what you want to achieve.',
              )}
            </p>
            <div className="mail">
              <a href={'mailto:' + mail}>{mail}</a>
              <CopyEmail />
            </div>
            <a className="primary" href={'mailto:' + mail}>
              <Mail />
              {t('Escribir correo', 'Write an email')}
            </a>
          </>
        ) : 'tech' in panel ? (
          <ProjectPanel p={panel} />
        ) : (
          <Read post={panel} />
        )}
      </div>
    </dialog>
  )
}
