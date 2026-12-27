import {
  SiTypescript,
  SiReact,
  SiPython,
  SiPostgresql,
  SiNodedotjs,
  SiFirebase,
  SiGit,
  SiGithub,
} from 'react-icons/si'
import { Network, ArrowUpRight } from 'lucide-react'
import { useSite } from '../store'

export function Stack() {
  const { t } = useSite()
  const tools = [
    ['TypeScript', SiTypescript, '#3178c6'],
    ['React', SiReact, '#0789b5'],
    ['Python', SiPython, '#3477aa'],
    ['SQL', SiPostgresql, '#336791'],
    ['Node.js', SiNodedotjs, '#3c893c'],
    ['Firebase', SiFirebase, '#ed650c'],
    ['Git', SiGit, '#f05032'],
    [t('Redes', 'Networking'), Network, '#5756c8'],
  ] as const
  return (
    <div className="stack">
      <h3>Tech stack</h3>
      <div>
        {tools.map(([name, Logo, color]) => (
          <span key={name}>
            <Logo style={{ color }} aria-hidden="true" />
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}
export function Bio() {
  const { t, c } = useSite()
  return (
    <div className="profileBio">
      <h2>{c.bio}</h2>
      <p>
        {t('Estudio Economía. Mi background en ', 'I study economics. My background in ')}
        <strong>{t('matemáticas discretas', 'discrete mathematics')}</strong>
        {t(
          ' y las horas que pasé dando tutorías me llevaron a crear ',
          ' and the hours I spent tutoring led me to build ',
        )}
        <mark>Cuantly</mark>.
      </p>
      <p>
        {t(
          'En Jarnes ayudo a empresas a integrar IA. También soy ',
          'At Jarnes I help businesses integrate AI. I’m also an ',
        )}
        <strong>{t('contribuidor open source', 'open source contributor')}</strong>
        {t(' y cuento lo que aprendo mientras programo.', ' and I share what I learn as I code.')}
      </p>
      <a className="noteLink" href="https://github.com/MarioIbago" target="_blank" rel="noreferrer">
        <SiGithub />
        GitHub <ArrowUpRight />
      </a>
    </div>
  )
}
