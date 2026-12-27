import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCheck,
  ContactRound,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react'
import { useSite } from '../store'
import { Art } from '../hero'
import type { Translate } from '../content'
import './Pipeline.css'

function Gmail() {
  return (
    <svg viewBox="0 0 24 20" aria-hidden="true">
      <path fill="#4285f4" d="M0 5l4.7 3.4V19H2a2 2 0 0 1-2-2Z" />
      <path fill="#34a853" d="M24 5l-4.7 3.4V19H22a2 2 0 0 0 2-2Z" />
      <path fill="#ea4335" d="M4.7 2.4 12 8l7.3-5.6v6L12 14 4.7 8.4Z" />
      <path fill="#c5221f" d="M0 5V3A2.4 2.4 0 0 1 3.8 1.7l.9.7v6Z" />
      <path fill="#fbbc04" d="M24 5V3a2.4 2.4 0 0 0-3.8-1.3l-.9.7v6Z" />
    </svg>
  )
}

function Excel() {
  return (
    <svg viewBox="0 0 24 22" aria-hidden="true">
      <rect x="6" width="17" height="22" rx="2" fill="#168653" />
      <path d="M14 0h7q2 0 2 2v5h-9Z" fill="#45b37d" />
      <path d="M14 14h9v6q0 2-2 2h-7Z" fill="#08633b" />
      <rect y="4" width="14" height="14" rx="2" fill="#107143" />
      <path d="M4.5 7l5 8m0-8-5 8" stroke="white" strokeWidth="2" />
    </svg>
  )
}

function scenario(t: Translate) {
  return {
    title: t('Del correo a la cotización', 'From email to quote'),
    hub: t('Orquestador de IA', 'AI orchestrator'),
    input: t('“¿Me cotizas 48 cajas?”', '“Could I get a quote for 48 boxes?”'),
    agents: [
      {
        area: t('Ventas', 'Sales'),
        app: 'Gmail',
        Icon: Gmail,
        value: t('48 cajas', '48 boxes'),
        summary: t(
          'Mía lee el correo y extrae el pedido. El orquestador le pide a Leo que confirme si hay 48 cajas.',
          'Mia reads the email and extracts the order. The orchestrator asks Leo to check if 48 boxes are available.',
        ),
      },
      {
        area: t('Almacén', 'Inventory'),
        app: 'Excel',
        Icon: Excel,
        value: t('60 en stock', '60 in stock'),
        summary: t(
          'Leo consulta el inventario en Excel. Hay 60 cajas, así que el orquestador pasa el pedido completo a Sam.',
          'Leo checks the inventory in Excel. There are 60 boxes, so the orchestrator sends the full request to Sam.',
        ),
      },
      {
        area: t('Costos', 'Pricing'),
        app: 'CRM',
        Icon: ContactRound,
        value: t('$25 c/u', '$25 each'),
        summary: t(
          'Sam consulta el precio acordado en el CRM. Multiplica 48 cajas por $25 y devuelve el cálculo al orquestador.',
          'Sam finds the agreed price in the CRM, multiplies 48 boxes by $25 and sends the calculation back to the orchestrator.',
        ),
      },
    ],
    output: t('Borrador para revisión', 'Draft for review'),
    result: '$1,200 MXN',
    close: t(
      'El orquestador reúne el pedido, las existencias y el precio. Ventas revisa la cotización y decide si la envía.',
      'The orchestrator combines the order, stock check and price. Sales reviews the quote and decides whether to send it.',
    ),
  }
}

const branches = [
  'M300 0V6Q300 16 290 16H110Q100 16 100 26V40',
  'M300 0V40',
  'M300 0V6Q300 16 310 16H490Q500 16 500 26V40',
]

// Each branch terminates at the center of one equal-width agent column.
function Routes({ step, returning = false }: { step: number; returning?: boolean }) {
  return (
    <svg
      className={'pipe-routes' + (returning ? ' pipe-return' : '')}
      viewBox="0 0 600 40"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {branches.map((d, index) => (
        <path className="pipe-line" key={d} d={d} data-complete={index < step} />
      ))}
      {branches.map((d, index) => {
        const relay = !returning && index === step - 1 && step < 3
        const receive = !returning && index === step
        if (!(relay || receive || (returning && step === 3))) return null
        return (
          <path
            className={'pipe-pulse pipe-tone-' + index + (returning || relay ? ' pipe-up' : '')}
            key={d + step}
            d={d}
            pathLength="100"
          />
        )
      })}
    </svg>
  )
}

// Pausing by hand sticks across visits in this tab. Scrolling away only stops the clock.
export function useDemoPlayback(id: string, count: number, duration: number) {
  const key = 'marioibarra.demo.' + id
  const panel = useRef<HTMLDivElement>(null)
  const [frame, setFrame] = useState({ step: 0, tick: 0 })
  const [playing, setPlaying] = useState(true)
  const [visible, setVisible] = useState(false)
  const [inView, setInView] = useState(false)
  const remaining = useRef(duration)
  const active = playing && visible && inView

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    function restore() {
      let saved: string | null = null
      try {
        saved = sessionStorage.getItem(key)
      } catch {
        // Playback also works with browser storage disabled.
      }
      const step = Number(saved)
      const paused = saved !== null && Number.isInteger(step) && step >= 0 && step < count
      if (paused) setFrame({ step, tick: 0 })
      setPlaying(!paused && !media.matches)
    }
    function visibility() {
      setVisible(!document.hidden)
    }
    function onReturn(event: PageTransitionEvent) {
      if (event.persisted) restore()
    }
    restore()
    visibility()
    media.addEventListener('change', restore)
    document.addEventListener('visibilitychange', visibility)
    window.addEventListener('pageshow', onReturn)
    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.25),
            { threshold: 0.25 },
          )
        : null
    if (observer && panel.current) observer.observe(panel.current)
    else setInView(true)
    return () => {
      observer?.disconnect()
      media.removeEventListener('change', restore)
      document.removeEventListener('visibilitychange', visibility)
      window.removeEventListener('pageshow', onReturn)
    }
  }, [key, count])

  useEffect(() => {
    remaining.current = duration
  }, [frame, duration])

  useEffect(() => {
    if (!active) return
    const start = performance.now()
    const timer = window.setTimeout(() => {
      setFrame({ step: (frame.step + 1) % count, tick: frame.tick + 1 })
    }, remaining.current)
    return () => {
      window.clearTimeout(timer)
      remaining.current = Math.max(0, remaining.current - (performance.now() - start))
    }
  }, [active, frame, count])

  function playback(run: boolean, toStep?: number) {
    if (toStep !== undefined) setFrame({ step: toStep, tick: frame.tick + 1 })
    setPlaying(run)
    try {
      if (run) sessionStorage.removeItem(key)
      else sessionStorage.setItem(key, String(toStep ?? frame.step))
    } catch {
      // Keep the in-memory choice.
    }
  }
  return { panel, playing, active, ...frame, duration, playback }
}

// A replay can start on the same step, so restart the indicator on each new frame.
export function DemoProgress({ active, tick, duration }: ReturnType<typeof useDemoPlayback>) {
  return (
    <span
      key={tick}
      aria-hidden="true"
      className="demo-elapsed"
      style={{
        animationDuration: duration + 'ms',
        animationPlayState: active ? 'running' : 'paused',
      }}
    />
  )
}

export function DemoButtons({ playing, playback }: ReturnType<typeof useDemoPlayback>) {
  const { t } = useSite()
  const label = playing ? t('Pausar', 'Pause') : t('Reproducir', 'Play')
  const replay = t('Repetir', 'Replay')
  const Icon = playing ? Pause : Play
  return (
    <>
      <button
        type="button"
        className="demo-play"
        title={label}
        aria-label={label}
        onClick={() => playback(!playing)}
      >
        <Icon aria-hidden="true" />
        <b>{label}</b>
      </button>
      <button type="button" title={replay} aria-label={replay} onClick={() => playback(true, 0)}>
        <RotateCcw aria-hidden="true" />
      </button>
    </>
  )
}

export function Pipeline() {
  const { t } = useSite()
  const demo = scenario(t)
  const player = useDemoPlayback('jarnes', demo.agents.length + 1, 6000)
  const { step, panel, active, playback } = player
  const done = step === demo.agents.length
  const names = [t('Mía', 'Mia'), 'Leo', 'Sam']
  function jump(index: number) {
    playback(false, index)
  }
  return (
    <div
      className="mi-pipeline"
      role="group"
      aria-label={demo.title}
      ref={panel}
      data-running={active}
    >
      <div className="pipe-head">
        <strong>{demo.title}</strong>
        <span>Demo · Jarnes</span>
      </div>
      <div className="pipe-board">
        <div className="pipe-hub">
          <Art id="mac" />
          <div>
            <strong>{demo.hub}</strong>
            <span>{demo.input}</span>
          </div>
        </div>
        <Routes step={step} />
        <div className="pipe-agents">
          {demo.agents.map(({ area, app, value, Icon }, i) => (
            <div key={i} className={'pipe-slot pipe-tone-' + i}>
              <button
                type="button"
                className="pipe-worker"
                aria-pressed={i === step}
                onClick={() => jump(i)}
              >
                <strong>{area}</strong>
                <span className="pipe-tool">
                  <Icon />
                  {app}
                </span>
                <span className="pipe-value">
                  {i < step && <Check aria-hidden="true" />}
                  {i <= step ? value : t('En espera', 'Waiting')}
                </span>
                <span className="pipe-pointer">
                  <MousePointer2 aria-hidden="true" />
                  <b>{names[i]}</b>
                </span>
              </button>
            </div>
          ))}
        </div>
        <Routes step={step} returning />
        <button type="button" className="pipe-out" onClick={() => jump(3)} aria-pressed={done}>
          <ClipboardCheck aria-hidden="true" />
          {demo.output}
          {done && <b>{demo.result}</b>}
        </button>
      </div>
      <div className="pipe-player">
        <div className="pipe-progress" aria-hidden="true">
          {[...demo.agents, demo.output].map((_, i) => (
            <i key={i} data-lit={step >= i}>
              {step === i && <DemoProgress {...player} />}
            </i>
          ))}
        </div>
        <span className="pipe-explainer" aria-live={active ? 'off' : 'polite'} aria-atomic="true">
          {done ? demo.close : demo.agents[step].summary}
        </span>
        <div className="pipe-controls demo-controls">
          <span>
            {t('Paso', 'Step')} {step + 1} / 4
          </span>
          <button
            type="button"
            aria-label={t('Paso anterior', 'Previous step')}
            disabled={step === 0}
            onClick={() => jump(step - 1)}
          >
            <ArrowLeft />
          </button>
          <DemoButtons {...player} />
          <button
            type="button"
            aria-label={t('Siguiente paso', 'Next step')}
            disabled={done}
            onClick={() => jump(step + 1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  )
}
