import { useState, useRef, useEffect } from 'react'
import {
  LayoutGrid,
  List,
  Play,
  Square,
  GalleryHorizontal,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from 'lucide-react'
import { shot, two, type Project } from '../content'
import { useSite } from '../store'

const extensions: Record<string, string> = {
  cuantly: 'png',
  competition: 'webp',
  question: 'webp',
  medical: 'webp',
  jarnes: 'svg',
  billqo: 'svg',
  paper: 'svg',
}
export function ProjectName({ p, as: Tag = 'h3' }: { p: Project; as?: 'h1' | 'h3' | 'span' }) {
  return (
    <Tag className="brandName">
      <img
        className={'mark mark-' + p.id}
        src={'/marks/' + p.id + '.' + extensions[p.id]}
        srcSet={
          p.id === 'cuantly' ? '/thumb/cuantly-128.webp 128w, /marks/cuantly.png 180w' : undefined
        }
        sizes={p.id === 'cuantly' ? (Tag === 'h1' ? '84px' : '42px') : undefined}
        width="48"
        height="48"
        alt=""
      />
      <span>{p.name}</span>
    </Tag>
  )
}

export function ProjectLead({ p }: { p: Project }) {
  const match = /^(\+?\d+)(.*)$/.exec(p.lead)
  return (
    <p>
      {match ? (
        <>
          <strong>{match[1]}</strong>
          {match[2]}
        </>
      ) : (
        p.lead
      )}
    </p>
  )
}
function Cover({
  p,
  lazy = true,
  moving = false,
  size = 'reel',
}: {
  p: Project
  lazy?: boolean
  moving?: boolean
  size?: 'grid' | 'list' | 'reel'
}) {
  return (
    <div className={'cover ' + p.id} style={{ backgroundColor: p.color }}>
      <img
        loading={lazy ? 'lazy' : 'eager'}
        alt=""
        src={shot(p)}
        srcSet={[
          '/thumb/' + p.id + '-440.webp 440w',
          '/thumb/' + p.id + '-760.webp 760w',
          shot(p) +
            ' ' +
            (p.id === 'competition' ? '1610' : p.id === 'billqo' ? '1180' : '1332') +
            'w',
        ].join(', ')}
        sizes={
          size === 'reel'
            ? '(max-width:820px) 84vw, min(54vw,780px)'
            : size === 'list'
              ? '(max-width:700px) 23vw, 215px'
              : p.id === 'competition'
                ? '(max-width:780px) 82vw, min(42vw,575px)'
                : '(max-width:659px) 82vw, (max-width:1079px) 41vw, min(26vw,365px)'
        }
        fetchPriority={lazy ? 'low' : 'auto'}
        width="1180"
        height={p.id === 'competition' ? '664' : '822'}
        decoding="async"
      />
      {moving && <img className="clipFrame" src={'/media/' + p.id + '.gif'} alt="" />}
    </div>
  )
}

function Reel() {
  const { t, work, c, href } = useSite()
  const [index, select] = useState(0)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const step = (delta: number) => select((i) => (i + work.length + delta) % work.length)
  const p = work[index]
  return (
    <div
      className="reel"
      onKeyDown={(e) => {
        if (e.altKey || e.ctrlKey || e.metaKey || !['ArrowLeft', 'ArrowRight'].includes(e.key))
          return
        const delta = e.key === 'ArrowLeft' ? -1 : 1
        if (e.target instanceof HTMLElement && e.target.closest('.reelMenu')) {
          const choices = e.currentTarget.querySelectorAll<HTMLButtonElement>('.reelMenu button')
          choices[(index + work.length + delta) % work.length].focus()
        }
        step(delta)
      }}
    >
      <div
        className="reelMenu"
        role="group"
        aria-label={t('Seleccionar proyecto', 'Select project')}
      >
        {work.map((item, i) => (
          <button
            key={item.id}
            aria-label={item.name}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            <ProjectName p={item} as="span" />
            <ChevronRight />
          </button>
        ))}
      </div>
      <div className="reelView" aria-live="polite" aria-atomic="true">
        <div
          className="reelImage"
          onTouchStart={(e) => {
            const start = e.touches[0]
            touch.current = e.touches.length === 1 ? { x: start.clientX, y: start.clientY } : null
          }}
          onTouchCancel={() => (touch.current = null)}
          onTouchEnd={(e) => {
            if (!touch.current) return
            const { x, y } = touch.current
            touch.current = null
            const dx = e.changedTouches[0].clientX - x,
              dy = e.changedTouches[0].clientY - y
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
              e.preventDefault()
              step(dx > 0 ? -1 : 1)
            }
          }}
        >
          <a
            key={p.id}
            className="screen"
            href={href('project/' + p.id)}
            aria-label={c.open + ' · ' + p.name}
          >
            <Cover p={p} lazy={false} />
          </a>
          <div className="reelSteps">
            <button
              aria-label={t('Proyecto anterior', 'Previous project')}
              onClick={() => step(-1)}
            >
              <ChevronLeft />
            </button>
            <button aria-label={t('Siguiente proyecto', 'Next project')} onClick={() => step(1)}>
              <ChevronRight />
            </button>
          </div>
        </div>
        <div className="reelInfo">
          <ProjectName p={p} />
          <ProjectLead p={p} />
          <a className="primary" href={href('project/' + p.id)}>
            {c.open} <ArrowRight />
          </a>
        </div>
      </div>
    </div>
  )
}

function ProjectTile({ p, list }: { p: Project; list: boolean }) {
  const { t, href, page } = useSite()
  const tile = useRef<HTMLDivElement>(null)
  const [manual, setManual] = useState<boolean | null>(null)
  const [visible, setVisible] = useState(false)
  const canPreview = !list && (p.id === 'competition' || p.id === 'cuantly')
  useEffect(() => {
    if (!canPreview || !tile.current || !('IntersectionObserver' in window)) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let onScreen = false
    function sync() {
      setVisible(onScreen && !document.hidden && !reduce.matches)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting && entry.intersectionRatio >= 0.45
        sync()
      },
      { threshold: 0.45 },
    )
    observer.observe(tile.current)
    reduce.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      reduce.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [canPreview])
  const playing = canPreview && (manual ?? visible)
  const label = playing
    ? t('Detener vista previa', 'Stop preview')
    : t('Reproducir vista previa', 'Play preview')
  return (
    <div ref={tile} className={'projectTile tile-' + p.id}>
      <a className="project" href={href('project/' + p.id)}>
        <Cover
          p={p}
          lazy={
            page === 'home' ||
            p.id === 'competition' ||
            p.id === 'medical' ||
            p.id === 'paper' ||
            p.id === 'question'
          }
          moving={playing}
          size={list ? 'list' : 'grid'}
        />
        <div className="projectLabel">
          <ProjectName p={p} />
          <ProjectLead p={p} />
        </div>
        <span className="read">
          <ArrowUpRight />
        </span>
      </a>
      {canPreview && (
        <button
          type="button"
          className="clipControl"
          onClick={() => setManual(!playing)}
          aria-pressed={playing}
          aria-label={label + ' · ' + p.name}
          title={label}
        >
          {playing ? <Square fill="currentColor" /> : <Play fill="currentColor" />}
          <span>{playing ? t('Detener', 'Stop') : 'GIF'}</span>
        </button>
      )}
    </div>
  )
}

export function Projects() {
  const { work, c, t, page } = useSite()
  const [mode, setMode] = useState('grid')
  const options = [
    { id: 'grid', label: t('Cuadrícula', 'Grid'), Icon: LayoutGrid },
    { id: 'reel', label: t('Carrusel', 'Carousel'), Icon: GalleryHorizontal },
    { id: 'list', label: t('Lista', 'List'), Icon: List },
  ]
  return (
    <section className="projects" id="projects" aria-label={c.projects}>
      <div className="projectHeading">
        {page === 'home' ? (
          <h2>
            {c.projects} <span>{two(work.length)}</span>
          </h2>
        ) : (
          <h1 className="pageHeading">
            {t('Mis', 'My')} <em>{t('proyectos.', 'projects.')}</em>
          </h1>
        )}
        <div
          className="viewModes"
          role="group"
          aria-label={t('Vista de proyectos', 'Project view')}
        >
          {options.map(({ id, label, Icon }) => (
            <button
              key={id}
              aria-label={label}
              title={label}
              aria-pressed={mode === id}
              onClick={() => setMode(id)}
            >
              <Icon />
            </button>
          ))}
        </div>
      </div>
      {mode === 'reel' ? (
        <Reel />
      ) : (
        <div className={mode === 'list' ? 'showList' : 'showGrid'}>
          {work.map((p) => (
            <ProjectTile p={p} key={mode + p.id} list={mode === 'list'} />
          ))}
        </div>
      )}
    </section>
  )
}
