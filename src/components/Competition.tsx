import { useState } from 'react'
import {
  ArrowUpRight,
  ClipboardCheck,
  Clock3,
  Eye,
  HardDrive,
  ShieldCheck,
  WifiOff,
} from 'lucide-react'
import { useSite } from '../store'
import './Competition.css'

export function Competition() {
  const { t } = useSite()
  const [index, select] = useState(0)
  const events = [
    {
      time: '09:08',
      Icon: Eye,
      title: t('Cambio de pestaña', 'Focus change'),
      detail: t(
        'La ventana pierde el foco durante 12 segundos. El docente puede revisar la duración y el contexto antes de decidir si requiere seguimiento.',
        'The exam loses focus for 12 seconds. The instructor can review the duration and context before deciding whether to follow up.',
      ),
    },
    {
      time: '09:21',
      Icon: WifiOff,
      title: t('Conexión interrumpida', 'Connection lost'),
      detail: t(
        'El navegador conserva las respuestas en IndexedDB. Al volver la conexión, el servidor verifica que la sesión siga autorizada antes de aceptar la entrega.',
        'IndexedDB preserves responses locally. Once the connection returns, the server checks that the session is still authorized before accepting a submission.',
      ),
    },
    {
      time: '09:45',
      Icon: ClipboardCheck,
      title: t('Entrega recibida', 'Exam submitted'),
      detail: t(
        'El servidor valida la entrega y la califica con la clave privada del examen. El equipo organizador revisa las incidencias y decide cuándo publicar los resultados.',
        'The server validates the submission and grades it against the private answer key. Organizers review session events and decide when to release results.',
      ),
    },
  ]
  const selected = events[index]
  return (
    <>
      <section className="reviewSession" aria-labelledby="session-title">
        <small>
          <Clock3 />
          {t('Sesión de ejemplo', 'Sample session')}
        </small>
        <h2 id="session-title">
          {t('¿Qué puede revisar el docente?', 'What can the instructor review?')}
        </h2>
        <p>
          {t(
            'La plataforma registra cambios de foco, salidas de pantalla completa, cortes de conexión e intentos de copiar o pegar. Cada evento aporta contexto para la revisión humana. Una señal aislada no demuestra una infracción.',
            'The platform records focus changes, fullscreen exits, connection loss and clipboard events. Each signal provides context for human review. A single event cannot establish misconduct.',
          )}
        </p>
        <div
          className="eventLine"
          role="group"
          aria-label={t('Eventos de sesión', 'Session events')}
        >
          {events.map(({ time, Icon, title }, i) => (
            <button
              key={time}
              aria-pressed={index === i}
              onClick={() => select(i)}
              aria-controls="eventText"
            >
              <Icon />
              <span>
                <b>{time}</b>
                {title}
              </span>
            </button>
          ))}
        </div>
        <p id="eventText" aria-live="polite">
          <strong>{selected.time}</strong> {selected.detail}
        </p>
      </section>
      <section className="brief">
        <h2>
          {t(
            'Una alternativa para competencias puntuales',
            'An alternative for one-off competitions',
          )}
        </h2>
        <p>
          {t(
            'Para este concurso necesitaba supervisar las sesiones desde el navegador, sin pedir a cada estudiante que instalara software. LockDown Browser restringe el acceso a otras aplicaciones y se comercializa con licencia institucional anual. Cuantly Competition se centra en registrar incidencias y conservar el trabajo del alumno, sin bloquear su dispositivo.',
            'For this competition I needed browser-based monitoring without requiring a software install. LockDown Browser restricts access to other applications under an annual institutional license. Cuantly Competition records session events and preserves student work while leaving the device unlocked.',
          )}
        </p>
        <a
          className="noteLink"
          target="_blank"
          rel="noreferrer"
          href="https://web.respondus.com/he/lockdownbrowser/pricing/"
        >
          {t('Licencias de Respondus', 'Respondus licensing')}
          <ArrowUpRight />
        </a>
      </section>
      <div className="caseSteps">
        <article>
          <Eye />
          <h3>{t('Privacidad', 'Privacy')}</h3>
          <p>
            {t(
              'La supervisión funciona sin grabar video, audio ni la pantalla del participante.',
              'Monitoring works without recording student video, audio or screen content.',
            )}
          </p>
        </article>
        <article>
          <HardDrive />
          <h3>{t('Continuidad', 'Recovery')}</h3>
          <p>
            {t(
              'Una interrupción de red deja las respuestas disponibles en el mismo navegador para reanudar el examen.',
              'Students can recover answers in the same browser after a network interruption.',
            )}
          </p>
        </article>
        <article>
          <ShieldCheck />
          <h3>{t('Integridad', 'Integrity')}</h3>
          <p>
            {t(
              'El orden de las opciones varía por participante. Las marcas de agua vinculan cada examen con su sesión.',
              'Answer choices are randomized per participant. Watermarks associate each exam with its session.',
            )}
          </p>
        </article>
      </div>
    </>
  )
}
