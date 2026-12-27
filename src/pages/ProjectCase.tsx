import { useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Camera,
  ShieldCheck,
  FileCheck2,
  FileSearch,
  RotateCw,
  HardDrive,
} from 'lucide-react'
import { useSite } from '../store'
import { type Project } from '../content'
import { ProjectName, ProjectLead } from '../components/Projects'
import { Gallery } from '../components/Gallery'
import { TechTags } from '../components/Profile'
import { Pipeline } from '../components/Pipeline'
import { Accounting } from '../components/Accounting'
import { Honors } from '../components/Honors'
import './ProjectCase.css'

function CuantlyStory() {
  const { t } = useSite()
  const levels = [
    [
      t('Señal de error', 'Error signal'),
      t(
        'Registro el paso donde cambió el resultado. Por ejemplo, se sumó 3 en lugar de restarlo.',
        'Capture the first incorrect operation, such as adding 3 instead of subtracting it.',
      ),
    ],
    [
      t('Razonamiento', 'Reasoning'),
      t(
        'Relaciono el intento con la habilidad y reviso si el patrón ya apareció en otros ejercicios.',
        'Map the attempt to a knowledge component and check prior attempts for recurring patterns.',
      ),
    ],
    [
      t('Intervención', 'Intervention'),
      t(
        'El tutor da una pista y propone otra ecuación para comprobar si el alumno ya domina ese paso.',
        'Return targeted feedback and generate a follow-up equation to assess skill mastery.',
      ),
    ],
  ]
  return (
    <>
      <div className="pisa">
        <div>
          <small>PISA 2025 · {t('Matemáticas', 'Mathematics')}</small>
          <h2>{t('¿Dónde se pierde el alumno?', 'Where does a learner get stuck?')}</h2>
          <p>
            {t(
              'En México, el 30% de los estudiantes de 15 años alcanzó al menos el nivel 2 en matemáticas. Es el nivel en el que pueden reconocer cómo representar una situación sencilla con matemáticas.',
              'In Mexico, 30% of 15-year-olds reached at least Level 2 in mathematics. At this level, students can recognize how to represent a simple situation mathematically.',
            )}
          </p>
          <a
            className="noteLink"
            href="https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/09/pisa-2025-results-volume-i-country-notes_88d1164e/mexico_40016e3e/85702d30-en.pdf#page=6"
            target="_blank"
            rel="noreferrer"
          >
            {t('Fuente · OCDE, página 6', 'Source · OECD, page 6')} <ArrowUpRight />
          </a>
        </div>
        <div className="pisaBars">
          <span>
            {t('México', 'Mexico')} <b>30%</b>
          </span>
          <div>
            <i style={{ width: '30%' }} />
          </div>
          <span>
            {t('Promedio OCDE', 'OECD average')} <b>65%</b>
          </span>
          <div>
            <i style={{ width: '65%' }} />
          </div>
        </div>
      </div>
      <section className="brief">
        <h2>{t('Memoria pedagógica en tres niveles', 'Three-layer learning memory')}</h2>
        <p>
          {t(
            'Diseñé un modelo que conecta habilidades, historial de errores y práctica personalizada. Los ejercicios se presentan en LaTeX y el docente puede ver el progreso por tema.',
            'I designed a memory model connecting knowledge components, error history and adaptive practice. Exercises render in LaTeX, and teachers can track progress by topic.',
          )}
        </p>
      </section>
      <div className="caseSteps">
        {levels.map(([title, desc], i) => (
          <article key={title}>
            <b>L{i + 1}</b>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
      <Pipeline school />
      <section className="brief competition">
        <h2>Cuantly Competition</h2>
        <p>
          {t(
            'También desarrollé una plataforma independiente para competencias de matemáticas. Cubre registro, asignación de exámenes, calificación en el servidor y publicación de resultados. Si falla la conexión, IndexedDB conserva las respuestas. Las señales de sesión permiten revisar incidencias sin activar cámara ni micrófono.',
            'I also built a separate math competition platform spanning registration, exam assignment, server-side grading and results. IndexedDB preserves answers during network interruptions. Session telemetry supports integrity reviews without camera or microphone access.',
          )}
        </p>
        <a
          className="noteLink"
          href="https://www.cuantly.com/competition"
          target="_blank"
          rel="noreferrer"
        >
          {t('Ver competencias', 'Explore competitions')} <ArrowUpRight />
        </a>
      </section>
      <Honors />
    </>
  )
}

function BillqoStory() {
  const { t } = useSite()
  return (
    <>
      <div className="caseSteps">
        <article>
          <Camera />
          <h3>{t('Escanea el ticket', 'Scan the receipt')}</h3>
          <p>
            {t(
              'La IA extrae comercio, fecha, total y RFC cuando aparecen en la foto.',
              'The receipt parser extracts merchant, transaction date, amount and tax ID when visible.',
            )}
          </p>
        </article>
        <article>
          <FileCheck2 />
          <h3>{t('Revisa y registra', 'Review and sync')}</h3>
          <p>
            {t(
              'Confirma el gasto en tu hoja. Los datos quedan listos para solicitar la factura.',
              'Confirm the entry in your Sheet and reuse the extracted fields for an invoice request.',
            )}
          </p>
        </article>
        <article>
          <ShieldCheck />
          <h3>{t('Controla el acceso', 'Limit access')}</h3>
          <p>
            {t(
              'Implementé OAuth 2.0 con PKCE, permisos por archivo y cifrado de tokens en el servidor.',
              'I implemented OAuth 2.0 with PKCE, file-scoped Drive access and server-side AES-256-GCM encryption for refresh tokens.',
            )}
          </p>
        </article>
      </div>
      <section className="brief" id="demo">
        <h2>{t('Prueba Billqo', 'Try Billqo')}</h2>
        <p>
          {t(
            'Cambia de mes, revisa los movimientos o activa el modo oscuro. Esta demo usa datos de ejemplo.',
            'Switch months, inspect transactions or toggle dark mode. This interactive demo uses sample data.',
          )}
        </p>
      </section>
      <Accounting />
    </>
  )
}

function JarnesStory() {
  const { t } = useSite()
  const steps = [
    [
      t('Diagnóstico', 'Discovery'),
      t(
        'Seguimos una solicitud desde el correo hasta la entrega. Identificamos esperas y tareas duplicadas.',
        'Trace an inquiry from inbox to delivery. Identify wait states, duplicate entry and manual handoffs.',
      ),
    ],
    [
      t('Implementación', 'Integration'),
      t(
        'Conectamos correo, inventario y CRM. El agente arma el borrador y una persona aprueba el envío.',
        'Connect email, inventory and CRM. An agent drafts a quote and a person approves it before delivery.',
      ),
    ],
    [
      t('Capacitación', 'Training'),
      t(
        'Cada área practica con casos reales, aprende a corregir errores y mide el cambio en sus indicadores.',
        'Teams run real scenarios, learn exception handling and measure changes against baseline KPIs.',
      ),
    ],
  ]
  return (
    <>
      <div className="caseSteps">
        {steps.map(([title, body], i) => (
          <article key={title}>
            <b>0{i + 1}</b>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <Pipeline />
    </>
  )
}
function ExtraStory({ p }: { p: Project }) {
  const { t } = useSite()
  const [revealed, set] = useState(false)
  if (p.id === 'cuantly') return <CuantlyStory />
  if (p.id === 'jarnes') return <JarnesStory />
  if (p.id === 'billqo') return <BillqoStory />
  if (p.id === 'question')
    return (
      <section className="miniSample">
        <small>Flashcard · {t('Matemáticas discretas', 'Discrete mathematics')}</small>
        <h2>
          {revealed
            ? t('8 subconjuntos', '8 subsets')
            : t(
                '¿Cuántos subconjuntos tiene un conjunto de 3 elementos?',
                'How many subsets does a 3-element set have?',
              )}
        </h2>
        {revealed && (
          <p>
            {t(
              'Cada elemento puede estar incluido o quedar fuera. Hay 2 × 2 × 2 posibilidades, contando el conjunto vacío.',
              'Each element is either included or excluded. That gives 2 × 2 × 2 possibilities, including the empty set.',
            )}
          </p>
        )}
        <button className="noteLink" onClick={() => set(!revealed)}>
          <RotateCw />
          {revealed ? t('Ver pregunta', 'Show question') : t('Ver respuesta', 'Reveal answer')}
        </button>
      </section>
    )
  if (p.id === 'medical')
    return (
      <section className="miniSample">
        <FileSearch />
        <h2>{t('Biblioteca, tutor y práctica', 'Library, tutor and practice')}</h2>
        <p>
          {t(
            'Si estás estudiando el sistema nervioso, puedes elegir la lectura del curso, preguntar por la función de una estructura y luego intentar explicarla de memoria. Volver al texto te permite revisar qué parte de tu respuesta faltó.',
            'For a nervous system module, select the course reading, ask about a structure’s function and then recall it from memory. Return to the source to check what your explanation missed.',
          )}
        </p>
      </section>
    )
  return (
    <section className="miniSample">
      <HardDrive />
      <h2>{t('Biblioteca local, modelo a elección', 'Local storage, configurable inference')}</h2>
      <p>
        {t(
          'IndexedDB guarda los PDFs, el texto y los análisis en el navegador. Puedes usar Ollama en local o conectar un proveedor como OpenAI, Claude o Gemini. Con un proveedor externo, los fragmentos de la consulta se envían al servicio elegido.',
          'IndexedDB persists PDFs, extracted text and annotations in the browser. Use local inference with Ollama or a provider such as OpenAI, Claude or Gemini. Remote inference sends relevant excerpts to the selected provider.',
        )}
      </p>
    </section>
  )
}

export function ProjectCase({ project: p }: { project: Project }) {
  const { href, t, c, work } = useSite()
  const next = work[(work.indexOf(p) + 1) % work.length]
  const external = p.url || (p.id === 'paper' ? 'https://github.com/MarioIbago/PaperMaxing' : '')
  return (
    <article className={'projectCase pc-' + p.id}>
      <a className="back" href={href('projects')}>
        <ArrowLeft />
        {c.projects}
      </a>
      <div className="caseHeader">
        <small>{p.kind}</small>
        <ProjectName p={p} as="h1" />
        <ProjectLead p={p} />
        <div className="caseActions">
          {external && (
            <a href={external} className="primary" target="_blank" rel="noreferrer">
              {p.id === 'paper'
                ? t('Ver en GitHub', 'View on GitHub')
                : t('Visitar ', 'Visit ') + p.name}
              <ArrowUpRight />
            </a>
          )}
          {p.id === 'billqo' && (
            <a className="primary" href="#demo">
              {t('Probar la demo', 'Try demo')}
              <ArrowRight />
            </a>
          )}
          {p.id === 'jarnes' && (
            <a href={href('contact')} className="noteLink">
              {c.talk}
              <ArrowRight />
            </a>
          )}
        </div>
      </div>
      <Gallery p={p} />
      <div className="caseBody">
        <TechTags tech={p.tech} />
        <section className="brief">
          <h2>{p.title}</h2>
          <p>{p.body}</p>
        </section>
        <ExtraStory p={p} />
        <div className="caseBottom">
          <a className="primary" href={href('contact')}>
            {c.talk} <ArrowUpRight />
          </a>
          <a href={href('project/' + next.id)}>
            <small>{t('Siguiente proyecto', 'Next project')}</small>
            <ProjectName p={next} as="span" />
            <ArrowRight />
          </a>
        </div>
      </div>
    </article>
  )
}
