import { useState } from 'react'
import { ArrowUpRight, Check, CircleCheck, CircleX, Link2 } from 'lucide-react'
import type { Post, Translate } from '../content'
import { useSite } from '../store'
import './HarnessArticle.css'

function CheckEquation() {
  const { t } = useSite()
  const [answer, setAnswer] = useState(7)
  const actual = 2 * answer + 3
  const valid = actual === 11
  return (
    <div className="equationDemo">
      <div role="group" aria-label={t('Selecciona un valor de x', 'Choose a value for x')}>
        <strong>{t('Prueba el verificador', 'Try the verifier')}</strong>
        {[7, 4, 5].map((x) => (
          <button key={x} aria-pressed={x === answer} onClick={() => setAnswer(x)}>
            x = {x}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <b>
          2 × {answer} + 3 = {actual}
        </b>
        <span className={valid ? 'equationValid' : 'equationError'}>
          {valid ? <CircleCheck /> : <CircleX />}
          {valid
            ? t(
                'Coincide con 11. El ejercicio pasa a revisión.',
                'Matches 11. The exercise moves to review.',
              )
            : t(
                'El resultado debe ser 11. El agente recibe el cálculo para corregir su respuesta.',
                'Expected 11. The agent gets the computed value and can revise its answer.',
              )}
        </span>
      </div>
      <small>
        {t(
          'Esta demo calcula el resultado en tu navegador. El paso del agente es ilustrativo.',
          'This demo runs the check in your browser. The agent response is illustrative.',
        )}
      </small>
    </div>
  )
}

function papers(t: Translate) {
  return [
    {
      title: 'Retrieval-Augmented Generation',
      author: 'Lewis et al. · 2020',
      id: '2005.11401',
      note: t(
        'Cómo incorporar documentos recuperados a la generación de una respuesta.',
        'How retrieval supplies external evidence to a generator.',
      ),
    },
    {
      title: 'ReAct',
      author: 'Yao et al. · 2022',
      id: '2210.03629',
      note: t(
        'Cómo un modelo alterna decisiones y acciones a partir de lo que observa.',
        'How a model interleaves reasoning and actions as it receives new observations.',
      ),
    },
    {
      title: 'AutoGen',
      author: 'Wu et al. · 2023',
      id: '2308.08155',
      note: t(
        'Cómo coordinar agentes que intercambian mensajes y usan herramientas.',
        'How agents coordinate through messages and tool calls.',
      ),
    },
  ]
}

function ShareArticle() {
  const { t } = useSite()
  const [copied, setCopied] = useState(false)
  const [fallback, setFallback] = useState('')
  async function copy() {
    const link = location.origin + location.pathname
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2300)
    } catch {
      setFallback(link)
    }
  }
  return (
    <div className="actions">
      <button onClick={copy} aria-live="polite">
        {copied ? <Check /> : <Link2 />}
        {copied ? t('Copiado', 'Copied') : t('Copiar enlace', 'Copy link')}
      </button>
      {fallback && <span className="fallback">{fallback}</span>}
    </div>
  )
}

export function HarnessArticle({ post }: { post: Post }) {
  const { t, href } = useSite()
  return (
    <article className="harnessArticle">
      <span className="journalMeta">
        {post.category} · {post.tech}
      </span>
      <h1>{post.title}</h1>
      <p>{post.paragraphs[0]}</p>
      <p>
        {t('Un ', 'An ')}
        <strong>{t('AI harness', 'agent harness')}</strong>
        {t(
          ' es el software que controla cómo trabaja un agente. Le entrega una tarea al modelo, comprueba qué herramientas puede usar, ejecuta las llamadas autorizadas y le devuelve los resultados. También decide cuándo parar.',
          ' is the software that manages an agent’s execution loop. It passes a task to the model, enforces tool permissions, runs authorized calls and returns observations to the model. It also checks when to stop.',
        )}
      </p>
      <p>{post.paragraphs[1]}</p>
      <h2>{t('¿Qué herramienta hace falta?', 'What tool does the agent need?')}</h2>
      <p>
        {t(
          'Para este ejercicio desarrollaría una herramienta con una sola función. Recibe los coeficientes de la ecuación y el valor propuesto para x. Sustituye ese valor y devuelve ambos lados de la igualdad. Así puedo probar la herramienta por separado antes de conectarla al modelo.',
          'For this exercise, I’d build a single-purpose tool. It takes the coefficients of a linear equation and a candidate value for x, substitutes that value and returns both sides of the equation. That gives me a deterministic check I can unit-test independently of the model.',
        )}
      </p>
      <CheckEquation />
      <h2>{t('Cómo reparto el trabajo', 'How I route the workload')}</h2>
      <p>
        {t(
          'Si quiero preparar diez ejercicios del mismo tema, primero necesito saber qué le cuesta al alumno. En mi red local puedo recuperar fragmentos de mis apuntes y pasarlos al agente que propone los ejercicios. Cuando uso esos fragmentos para guiar la generación, estoy aplicando una idea de ',
          'To generate ten exercises on the same topic, I first need to know where the student is struggling. I can retrieve passages from my local notes and pass them to the exercise generator. Conditioning generation on those passages is an example of ',
        )}
        <strong>retrieval-augmented generation (RAG)</strong>.
      </p>
      <p>
        {t(
          'Un equipo puede generar ejercicios mientras otro verifica los que ya están listos. El orquestador mantiene una cola de tareas y, en este ejemplo, solo manda a revisión los ejercicios que pasaron la comprobación.',
          'One machine can generate exercises while another validates completed items. In this example, the orchestrator manages a task queue and only forwards verified items to the review stage.',
        )}
      </p>
      <p>
        {t('En el ', 'At the ')}
        <strong>handoff</strong>
        {t(
          ', el agente que revisa recibe el enunciado, la solución propuesta y el resultado del verificador. Su trabajo es pedagógico. ¿La explicación ayuda al alumno a entender qué operación debía hacer primero?',
          ', the reviewer agent receives the problem, proposed solution and verifier output. Its task is pedagogical. Does the explanation help the student understand what operation to perform first?',
        )}
      </p>
      <h2>{t('¿Cuándo debe parar?', 'What should terminate the loop?')}</h2>
      <p>
        {t(
          'Para esta tarea dejaría que el agente corrigiera su respuesta una vez. Si vuelve a fallar, guardaría el ejercicio para revisarlo yo. Una corrección tiene sentido cuando el agente recibe información nueva, como el valor exacto que calculó la herramienta.',
          'For this task I’d allow one retry with the verifier output. If that fails, I’d queue the exercise for manual review. A retry is useful when the agent gets new information, such as the exact value computed by the tool.',
        )}
      </p>
      <p>
        {t(
          'Para saber si el harness ayuda, compararía dos corridas con el mismo modelo y los mismos ejercicios. Mediría cuántas respuestas incorrectas llegan al alumno, cuántas correctas se descartan y cuánto tarda cada revisión.',
          'To evaluate the harness, I’d run the same model on the same exercises with and without verification. I’d measure incorrect answers released, correct answers rejected and latency per review.',
        )}
      </p>
      <section className="harnessResearch">
        <h2>{t('Tres papers para profundizar', 'Further reading')}</h2>
        {papers(t).map(({ id, title, author, note }) => (
          <a key={id} href={'https://arxiv.org/abs/' + id} target="_blank" rel="noreferrer">
            <span>
              <small>{author}</small>
              <strong>{title}</strong>
              {note}
            </span>
            <ArrowUpRight />
          </a>
        ))}
      </section>
      <div className="harnessFooter">
        <a className="noteLink" href={href('lab')}>
          {t('Explorar mi Home Lab', 'Explore my Home Lab')} <ArrowUpRight />
        </a>
        <ShareArticle />
      </div>
    </article>
  )
}
