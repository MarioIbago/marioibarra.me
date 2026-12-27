import { Check, Cloud, Database, User, X } from 'lucide-react'
import { useSite } from '../store'
import { DemoButtons, DemoProgress, useDemoPlayback } from './Pipeline'
import './CuantlyFlow.css'

export function CuantlyFlow() {
  const { t } = useSite()
  const title = t('Del error al siguiente ejercicio', 'From a mistake to the next problem')
  const stages = [
    {
      name: t('Diagnóstico', 'Diagnosis'),
      prompt: t('Primer intento del alumno', 'The student’s first attempt'),
      feedback: t('Error de signo', 'Sign error'),
      equation: '2x + 3 = 11',
      work: '2x = 11',
      operation: '+ 3',
      result: 'x = 7',
      model: t(
        'El modelo de diagnóstico detecta que el alumno sumó 3 cuando debía restarlo.',
        'The diagnostic model spots where the student added 3 instead of subtracting it.',
      ),
      memory: t(
        'Busca intentos similares y encuentra el mismo error de signo en otra ecuación.',
        'A search for similar attempts finds the same sign error in an earlier equation.',
      ),
      profile: t('Necesita practicar cómo deshacer una suma.', 'Needs practice undoing addition.'),
    },
    {
      name: t('Tutoría', 'Tutoring'),
      prompt: t(
        '¿Qué puedes restar en ambos lados para eliminar el +3?',
        'What can you subtract from both sides to cancel the +3?',
      ),
      equation: '2x + 3 = 11',
      work: '2x = 11',
      feedback: t('Corrección con pista', 'Corrected with a hint'),
      operation: '− 3',
      result: 'x = 4',
      model: t(
        'El modelo tutor prepara una pista sobre el primer paso y deja el cálculo al alumno.',
        'The tutoring model gives a hint about the first step and lets the student do the math.',
      ),
      memory: t(
        'Recupera un ejemplo de cómo mantener la igualdad al restar en ambos lados.',
        'Retrieves an example of keeping an equation balanced by subtracting from both sides.',
      ),
      profile: t(
        'Resuelve con una pista. El siguiente intento será sin ayuda.',
        'Solved with a hint. Next, try without help.',
      ),
    },
    {
      name: t('Práctica', 'Practice'),
      prompt: t(
        'Inténtalo sin pista. Escribe solo el primer paso.',
        'Try it without a hint. Write just the first step.',
      ),
      equation: '3x + 5 = 20',
      work: '3x = 20',
      feedback: t('Primer paso correcto', 'Correct first step'),
      operation: '− 5',
      result: '3x = 15',
      model: t(
        'El modelo de práctica cambia los números y comprueba si el alumno elige la resta.',
        'The practice model changes the numbers and checks whether the student subtracts.',
      ),
      memory: t(
        'Encuentra otra ecuación que exige la misma operación inversa.',
        'Finds another equation that calls for the same inverse operation.',
      ),
      profile: t(
        'Resta sin ayuda. Cuantly le propone terminar el despeje por su cuenta.',
        'Subtracted without help. Cuantly now asks the student to finish solving for x.',
      ),
    },
  ]
  const player = useDemoPlayback('cuantly', stages.length, 10500)
  const { panel, step, active, playback } = player
  const stage = stages[step]
  const Result = step ? Check : X
  const details = [
    { Icon: Cloud, label: t('Orquestador en la nube', 'Cloud orchestrator'), text: stage.model },
    { Icon: Database, label: t('Base de datos vectorial', 'Vector database'), text: stage.memory },
    { Icon: User, label: t('Perfil del alumno', 'Student profile'), text: stage.profile },
  ]

  return (
    <div className="cq-flow" role="group" aria-label={title} ref={panel} data-running={active}>
      <div className="cq-heading">
        <img src="/thumb/cuantly-128.webp" width="38" height="38" alt="" />
        <strong>{title}</strong>
        <div className="demo-controls">
          <DemoButtons {...player} />
        </div>
      </div>
      <p className="cq-intro">
        {t(
          'En esta sesión de ejemplo, Cuantly coordina en la nube modelos open source y modelos propios que adapté a las matemáticas con fine-tuning.',
          'In this sample session, Cuantly coordinates open-source models and models I fine-tuned for math, all running in the cloud.',
        )}
      </p>
      <div className="cq-stages" role="group" aria-label={t('Etapa de la sesión', 'Session stage')}>
        {stages.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={step === i}
            onClick={() => playback(false, i)}
          >
            <span aria-hidden="true">{i + 1}</span>
            {name}
            {step === i && <DemoProgress {...player} />}
          </button>
        ))}
      </div>
      <div className="cq-session" aria-live={active ? 'off' : 'polite'} aria-atomic="true">
        <div className="cq-page" data-error={step === 0}>
          <strong>{stage.prompt}</strong>
          <div className="cq-math" key={player.tick}>
            <span>{stage.equation}</span>
            <span>
              {stage.work} <em>{stage.operation}</em>
            </span>
            <b>
              {stage.result}
              <Result aria-hidden="true" />
            </b>
          </div>
          <small>{stage.feedback}</small>
        </div>
        <dl className="cq-log">
          {details.map(({ Icon, label, text }) => (
            <div key={label}>
              <dt>
                <Icon aria-hidden="true" />
                {label}
              </dt>
              <dd key={player.tick}>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
