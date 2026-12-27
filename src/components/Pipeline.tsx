import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CircleCheck,
  ClipboardCheck,
  ContactRound,
  MessageCircle,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
  SquarePen,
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

function scenario(t: Translate, school: boolean) {
  return school
    ? {
        title: t('Del error al siguiente ejercicio', 'From a mistake to the next problem'),
        hub: t('Orquestador de Cuantly', 'Cuantly orchestrator'),
        input: '2x + 3 = 11   →   x = 7',
        agents: [
          {
            area: t('Diagnóstico', 'Diagnosis'),
            app: t('Pizarra', 'Board'),
            Icon: SquarePen,
            value: '2x = 14',
            summary: t(
              'Mía detecta el primer error. El alumno sumó 3 en vez de restar. El orquestador le pasa ese paso a Leo.',
              'Mia spots the first error. The student added 3 instead of subtracting it. The orchestrator sends that step to Leo.',
            ),
          },
          {
            area: t('Tutoría', 'Tutoring'),
            app: t('Chat IA', 'AI chat'),
            Icon: MessageCircle,
            value: t('Restar 3', 'Subtract 3'),
            summary: t(
              'Leo pregunta cómo eliminar el 3 de ambos lados. El alumno corrige su respuesta a x = 4 y Sam recibe la habilidad que toca reforzar.',
              'Leo asks how to remove the 3 from both sides. The student corrects the answer to x = 4 and Sam gets the skill to practice.',
            ),
          },
          {
            area: t('Práctica', 'Practice'),
            app: t('Banco', 'Library'),
            Icon: BookOpen,
            value: '3x + 5 = 20',
            summary: t(
              'Sam elige otro ejercicio del banco para probar el mismo paso. Esta vez pide solo la primera línea.',
              'Sam picks a new problem that tests the same skill. This time, the student only needs to write the first line.',
            ),
          },
        ],
        output: t('Primer paso correcto', 'Correct first step'),
        result: '3x = 15',
        close: t(
          'El alumno restó 5 en ambos lados. Cuantly registra el avance y le propone resolver el resto por su cuenta.',
          'The student subtracted 5 from both sides. Cuantly records the progress and asks them to finish independently.',
        ),
      }
    : {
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

export function Pipeline({ school = false }: { school?: boolean }) {
  const { t } = useSite()
  const demo = scenario(t, school)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [inView, setInView] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const done = step === demo.agents.length
  const active = playing && inView
  const names = [t('Mía', 'Mia'), 'Leo', 'Sam']

  useEffect(() => {
    const element = panel.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.25),
      {
        threshold: 0.25,
      },
    )
    observer.observe(element)
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPlaying(!media.matches)
    function onMotion() {
      if (media.matches) setPlaying(false)
    }
    media.addEventListener('change', onMotion)
    return () => {
      observer.disconnect()
      media.removeEventListener('change', onMotion)
    }
  }, [])

  useEffect(() => {
    if (!active || done) return
    const timer = window.setTimeout(() => setStep((s) => s + 1), 6000)
    return () => window.clearTimeout(timer)
  }, [step, active, done])

  function jump(index: number) {
    setStep(index)
    setPlaying(false)
  }
  function playback() {
    if (done) {
      setStep(0)
      setPlaying(true)
    } else setPlaying(!playing)
  }
  const PlayIcon = done ? RotateCcw : playing ? Pause : Play
  const label = done
    ? t('Repetir', 'Replay')
    : playing
      ? t('Pausar', 'Pause')
      : t('Reproducir', 'Play')
  const Outcome = school ? CircleCheck : ClipboardCheck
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
        <span>Demo · {school ? 'Cuantly' : 'Jarnes'}</span>
      </div>
      <div className="pipe-board">
        <div className="pipe-hub">
          <Art id={school ? 'reader' : 'mac'} />
          <div>
            <strong>{demo.hub}</strong>
            <span>{demo.input}</span>
          </div>
        </div>
        <Routes step={step} />
        <div className="pipe-agents">
          {demo.agents.map(({ area, app, value, Icon }, i) => (
            <div key={i} className={'pipe-slot pipe-tone-' + i}>
              <button className="pipe-worker" aria-pressed={i === step} onClick={() => jump(i)}>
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
        <button className="pipe-out" onClick={() => jump(3)} aria-pressed={done}>
          <Outcome aria-hidden="true" />
          {demo.output}
          {done && <b>{demo.result}</b>}
        </button>
      </div>
      <div className="pipe-player">
        <div className="pipe-progress" aria-hidden="true">
          {demo.agents.map((entry, i) => (
            <i key={entry.area} data-lit={step >= i} />
          ))}
          <i data-lit={done} />
        </div>
        <span className="pipe-explainer" aria-live={active ? 'off' : 'polite'} aria-atomic="true">
          {done ? demo.close : demo.agents[step].summary}
        </span>
        <div className="pipe-controls">
          <span>
            {t('Paso', 'Step')} {step + 1} / 4
          </span>
          <button
            aria-label={t('Paso anterior', 'Previous step')}
            disabled={step === 0}
            onClick={() => jump(step - 1)}
          >
            <ArrowLeft />
          </button>
          <button className="pipe-play" aria-label={label} title={label} onClick={playback}>
            <PlayIcon />
          </button>
          <button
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
