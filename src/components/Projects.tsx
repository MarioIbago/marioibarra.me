import { useState, useRef } from 'react'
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
}: {
  p: Project
  lazy?: boolean
  moving?: boolean
}) {
  return (
    <div className={'cover ' + p.id} style={{ backgroundColor: p.color }}>
      <img
        loading={lazy ? 'lazy' : 'eager'}
        alt=""
        src={shot(p)}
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
  const [playing, setPlaying] = useState(false)
  const canPreview = !list && (p.id === 'competition' || p.id === 'cuantly')
  const label = playing
    ? t('Detener vista previa', 'Stop preview')
    : t('Reproducir vista previa', 'Play preview')
  return (
    <div className={'projectTile tile-' + p.id}>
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
          onClick={() => setPlaying(!playing)}
          aria-pressed={playing}
          aria-label={label + ' · ' + p.name}
          title={label}
        >
          {playing ? <Square fill="currentColor" /> : <Play fill="currentColor" />}
          <span>{playing ? t('Cerrar', 'Close') : 'GIF'}</span>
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
