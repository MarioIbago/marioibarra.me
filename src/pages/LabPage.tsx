import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { SiCloudflare } from 'react-icons/si'
import { Art } from '../hero'
import { useSite } from '../store'
import './LabPage.css'

function LabNetwork() {
  const { t } = useSite()
  const [selected, select] = useState(0)
  const routes = [
    {
      name: 'Intranet',
      nodes: [
        {
          icon: 'mac',
          label: t('Equipo en casa', 'Home device'),
          detail: t('Solicitud', 'Request'),
        },
        { icon: 'server', label: t('Red local', 'Local network'), detail: 'LAN' },
        {
          icon: 'folder',
          label: t('Servicio interno', 'Internal service'),
          detail: t('Respuesta', 'Response'),
        },
      ],
      caption: t(
        'Desde mis equipos consulto los servicios que alojo en casa. Las solicitudes y las respuestas circulan dentro de la red local.',
        'I use my own devices to access the services I host at home. Requests and responses stay on the local network.',
      ),
    },
    {
      name: 'Staging',
      nodes: [
        {
          icon: 'mac',
          label: t('Cliente remoto', 'Remote client'),
          detail: t('Prueba', 'Test request'),
        },
        { icon: 'cloud', label: 'Cloudflare Tunnel', detail: t('Conexión', 'Connection') },
        { icon: 'server', label: t('Microservicio', 'Microservice'), detail: 'Staging' },
      ],
      caption: t(
        'Uso Cloudflare Tunnel para probar un microservicio desde fuera de casa. En staging verifico cómo responde la API antes de desplegar esa versión en producción.',
        'I use Cloudflare Tunnel to test a microservice from outside my home network. I validate API responses in staging before deploying that version to production.',
      ),
    },
    {
      name: 'AI harness',
      nodes: [
        { icon: 'book', label: t('Problema', 'Problem'), detail: t('Entrada', 'Input') },
        { icon: 'chip', label: 'AI harness', detail: t('Orquestación', 'Orchestration') },
        { icon: 'calc', label: t('Agentes', 'Agents'), detail: t('Verificación', 'Verification') },
      ],
      caption: t(
        'Para evaluar una solución matemática, el harness asigna la resolución y la verificación a agentes distintos. Un agente puede sustituir el resultado en la ecuación original y devolver el error al orquestador.',
        'When I test a math solution, the harness assigns solving and verification to separate agents. A verifier can substitute the result into the original equation and report discrepancies to the orchestrator.',
      ),
    },
  ]
  const current = routes[selected]
  return (
    <section aria-labelledby="lab-network-heading">
      <div className="labNetworkHead">
        <h2 id="lab-network-heading">{t('Arquitectura de la red', 'Network architecture')}</h2>
        <div role="group" aria-label={t('Flujo de datos', 'Data flow')}>
          {routes.map(({ name }, i) => (
            <button
              key={name}
              aria-pressed={selected === i}
              aria-controls="lab-flow"
              onClick={() => select(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <figure className="labNetwork" id="lab-flow" aria-live="polite" aria-atomic="true">
        <ol key={current.name} aria-label={current.name}>
          {current.nodes.map(({ icon, label, detail }) => (
            <li key={label}>
              {icon === 'cloud' ? <SiCloudflare aria-hidden="true" /> : <Art id={icon} />}
              <div>
                <strong>{label}</strong>
                <span>{detail}</span>
              </div>
              <i aria-hidden="true" />
            </li>
          ))}
        </ol>
        <figcaption>{current.caption}</figcaption>
      </figure>
    </section>
  )
}

function LocalEvaluation() {
  const { t } = useSite()
  return (
    <section className="labEvaluation" aria-labelledby="lab-eval-heading">
      <div>
        <strong>{t('Evaluación preliminar', 'Preliminary evaluation')}</strong>
        <h2 id="lab-eval-heading">Cuantly · AIME 2024–2025</h2>
        <p>
          {t(
            'En una prueba local con problemas de ambas ediciones del AIME, la tasa de aciertos de Cuantly superó en 10 puntos porcentuales a la del modelo de Google que utilicé como referencia.',
            'In a local evaluation on problems from both AIME editions, Cuantly’s accuracy was 10 percentage points higher than that of the Google model I used as a baseline.',
          )}
        </p>
        <details>
          <summary>{t('Alcance y reproducibilidad', 'Scope and reproducibility')}</summary>
          <p>
            {t(
              'La diferencia corresponde a esta prueba. Para reproducirla hace falta identificar la versión del modelo de referencia, los problemas seleccionados y el número de intentos por problema.',
              'The observed difference is specific to this run. Replication requires the baseline model version, the exact problem set and the number of attempts per problem.',
            )}
          </p>
        </details>
      </div>
      <figure className="labDelta">
        <figcaption>
          {t('Diferencia observada · Prueba local', 'Observed difference · Local test')}
        </figcaption>
        <b>
          +10 <span>{t('puntos porcentuales', 'percentage points')}</span>
        </b>
        <div aria-hidden="true">
          <div className="labAxis" />
          <div className="labTicks">
            <span>0</span>
            <span>+5</span>
            <span>+10</span>
          </div>
          <div className="labLabels">
            <span>{t('Referencia de Google', 'Google baseline')}</span>
            <span>Cuantly</span>
          </div>
        </div>
      </figure>
    </section>
  )
}

export function LabPage() {
  const { t, c, href } = useSite()
  return (
    <div className="inside labPage">
      <div className="pageIntro">
        <div>
          <span>{t('Sistemas e IA', 'Systems and AI')}</span>
          <h1>
            Home <em>Lab.</em>
          </h1>
          <p>
            {t(
              'En casa mantengo una intranet para alojar servicios y evaluar modelos de lenguaje. Uso ',
              'I run an intranet at home to host services and evaluate language models. I use ',
            )}
            <mark>Cloudflare Tunnel</mark>
            {t(' para probar microservicios en staging.', ' to test microservices in staging.')}
          </p>
        </div>
        <Art id="server" />
      </div>
      <LabNetwork />
      <section className="labResearch">
        <h2>{t('Modelos y agentes', 'Models and agents')}</h2>
        <div>
          {c.experiments.map(({ name, body }, i) => (
            <article key={name}>
              <h3>
                <Art id={i === 0 ? 'chip' : 'disk'} />
                {name}
              </h3>
              <p>{body}</p>
              {i === 0 && (
                <a className="noteLink" href={href('post/ai-harness')}>
                  {t('¿Qué es un AI harness?', 'What is an agent harness?')} <ArrowRight />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
      <LocalEvaluation />
    </div>
  )
}
