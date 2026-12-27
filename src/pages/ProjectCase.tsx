import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Camera,
  ShieldCheck,
  FileCheck2,
  PlayCircle,
  RotateCw,
  HardDrive,
} from 'lucide-react'
import { useSite } from '../store'
import { type Project } from '../content'
import { ProjectName, ProjectLead } from '../components/Projects'
import { Gallery } from '../components/Gallery'
import { TechTags } from '../components/Profile'
import { CuantlyFlow } from '../components/CuantlyFlow'
import { Pipeline } from '../components/Pipeline'
import { Accounting } from '../components/Accounting'
import { Honors } from '../components/Honors'
import './ProjectCase.css'
import { Competition } from '../components/Competition'
import { SemanticMap } from '../components/SemanticMap'

function CuantlyStory() {
  const { t, href } = useSite()
  useEffect(() => {
    // A browser can reserve its own shortcuts. This is only a UI deterrent on the presentation page.
    function onShortcut(event: KeyboardEvent) {
      const key = event.key.toLowerCase()
      const inspector = (event.ctrlKey && event.shiftKey) || (event.metaKey && event.altKey)
      if (key === 'f12' || (inspector && ['i', 'j', 'c'].includes(key))) event.preventDefault()
    }
    window.addEventListener('keydown', onShortcut, true)
    return () => window.removeEventListener('keydown', onShortcut, true)
  }, [])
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
      <figure id="presentacion" className="cuantlyVideo">
        <video
          controls
          controlsList="nodownload"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          draggable={false}
          playsInline
          preload="none"
          width="1280"
          height="720"
          poster="/media/presentacion.webp"
          src="/media/cuantly.mp4"
          aria-label={t('Presentación general de Cuantly', 'Cuantly product overview in Spanish')}
        />
        <figcaption>
          <span>{t('Cuantly en un minuto', 'Cuantly in one minute')}</span>
          <span>ES · 1:00</span>
        </figcaption>
        <details>
          <summary>{t('Descripción del video', 'Video description')}</summary>
          <p>
            {t(
              'La presentación recorre una sesión de matemáticas. El estudiante elige un tema y responde una pregunta. Cuantly presenta una solución paso a paso y adapta la práctica a sus respuestas. La sesión se puede continuar desde una computadora o un celular.',
              'The video walks through a math practice session. A student selects a topic and answers a question. Cuantly shows a step-by-step solution and adapts subsequent practice to the response. The session can continue on a computer or phone.',
            )}
          </p>
        </details>
      </figure>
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
      <CuantlyFlow />
      <section className="brief competition">
        <h2>Cuantly Competition</h2>
        <p>
          {t(
            'En la plataforma de competencias organicé un concurso para 50 estudiantes de alto rendimiento. Los docentes pudieron revisar incidencias sin grabar a los participantes.',
            'I hosted a competition for 50 high-achieving students on a separate platform where teachers could review exam events without recording participants.',
          )}
        </p>
        <a className="noteLink" href={href('project/competition')}>
          {t('Ver la plataforma de competencias', 'Explore the competition platform')}{' '}
          <ArrowRight />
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
              'Con OAuth 2.0 y PKCE, Billqo solicita acceso a los archivos que creas o autorizas para la aplicación mediante el permiso drive.file.',
              'Billqo uses OAuth 2.0 with PKCE and the drive.file scope to limit access to files created or explicitly authorized for the app.',
            )}
          </p>
        </article>
      </div>
      <details className="oauthDetail">
        <summary>
          {t(
            '¿Qué guarda Billqo al vincular Google?',
            'What does Billqo store when I connect Google?',
          )}
        </summary>
        <p>
          {t(
            'Firebase Authentication identifica al usuario. El servidor intercambia el código de autorización de Google y cifra el refresh token con AES-256-GCM. Firestore conserva los metadatos de conexión y el token cifrado. Los importes y las categorías se guardan en la hoja del usuario.',
            'Firebase Authentication identifies the user. The backend exchanges the Google authorization code and encrypts the refresh token using AES-256-GCM. Firestore stores connection metadata and the encrypted token. Transaction amounts and categories live in the user’s Sheet.',
          )}
        </p>
      </details>
      <section className="brief" id="demo">
        <h2>{t('El panel de Mario', 'Mario’s dashboard')}</h2>
        <p>
          {t(
            'Cambia de mes para ver cómo varían el saldo y los gastos. En «Subir ticket» puedes revisar los datos de una compra antes de registrarla.',
            'Switch months to compare balances and expenses. Open the receipt tab to review a purchase before recording it.',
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
      <section className="literacyPanel">
        <h2>AI literacy</h2>
        <p>
          {t(
            'En Jarnes creemos que el valor de la IA depende de las capacidades que desarrolla el equipo. Por eso enseñamos a decidir qué tareas delegar a un modelo, cómo verificar sus resultados y cuándo debe intervenir una persona.',
            'At Jarnes, we believe the value of AI depends on the capabilities a team develops. We teach teams to decide what to delegate to a model, how to verify its output and when human review is necessary.',
          )}
        </p>
      </section>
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
  if (p.id === 'competition') return <Competition />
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
  if (p.id === 'medical') return <SemanticMap />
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
                : p.id === 'competition'
                  ? t('Ir a la competencia', 'Visit competition site')
                  : t('Visitar ', 'Visit ') + p.name}
              <ArrowUpRight />
            </a>
          )}
          {p.id === 'cuantly' && (
            <a className="noteLink" href="#presentacion">
              <PlayCircle />
              {t('Ver video', 'Watch video')}
            </a>
          )}
          {p.id === 'billqo' && (
            <a className="primary" href="#demo">
              {t('Explorar el panel', 'Explore dashboard')}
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
