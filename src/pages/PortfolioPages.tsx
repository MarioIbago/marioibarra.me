import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Mail, ArrowRight } from 'lucide-react'
import { useSite } from '../store'
import { mail, type Post, type Project } from '../content'
import { Projects } from '../components/Projects'
import { JarnesLink } from '../components/JarnesLink'
import { Services, CopyEmail } from '../Sections'
import { HarnessArticle } from '../components/HarnessArticle'
import { ProjectCase } from './ProjectCase'
import { Honors } from '../components/Honors'
import { Art, Social } from '../hero'
import { Stack, Bio } from '../components/Profile'
import { Pipeline } from '../components/Pipeline'
import { Journal } from './Journal'

import { LabPage } from './LabPage'

function ContactPage() {
  const { t, c } = useSite()
  const topics = [
    t('IA para mi equipo', 'AI for my team'),
    t('Software a la medida', 'Custom software'),
    t('Colaboración', 'Collaboration'),
  ]
  const [index, choose] = useState(0)
  return (
    <div className="contactPage pageIntro">
      <div>
        <span>{c.contact}</span>
        <h1>
          {t('¿En qué podemos', 'How can we')} <em>{t('colaborar?', 'work together?')}</em>
        </h1>
        <p>
          {t(
            'Cuéntame qué proceso quieres mejorar, cómo funciona ahora y qué resultado te interesa medir.',
            'Tell me about your current workflow, the problem you want to solve and the outcome you want to measure.',
          )}
        </p>
        <div
          className="contactChoices"
          role="group"
          aria-label={t('Asunto del correo', 'Email subject')}
        >
          {topics.map((s, i) => (
            <button key={s} aria-pressed={index === i} onClick={() => choose(i)}>
              {s}
            </button>
          ))}
        </div>
        <div className="mail">
          <a href={'mailto:' + mail}>{mail}</a>
          <CopyEmail />
        </div>
        <div className="actions">
          <a
            className="primary"
            href={'mailto:' + mail + '?subject=' + encodeURIComponent(topics[index])}
          >
            <Mail />
            {t('Escríbeme', 'Email me')}
          </a>
          <Social />
        </div>
      </div>
      <Art id="chat" />
    </div>
  )
}
export function PortfolioPage({ project, post }: { project?: Project; post?: Post }) {
  const { page, t, c, href } = useSite()
  if (project) return <ProjectCase project={project} />
  if (post)
    return (
      <div className="storyPage">
        <a className="back" href={href('blog')}>
          <ArrowLeft />
          {c.notes}
        </a>
        <HarnessArticle post={post} />
      </div>
    )
  switch (page) {
    case 'projects':
      return (
        <div className="inside">
          <Projects />
        </div>
      )
    case 'blog':
      return <Journal />
    case 'lab':
      return <LabPage />
    case 'services':
      return (
        <div className="inside">
          <div className="pageIntro">
            <div>
              <span>
                <JarnesLink />
              </span>
              <h1>
                {t('IA para', 'AI for')} <em>{t('tu equipo.', 'your team.')}</em>
              </h1>
              <p>
                {t(
                  'Trabajamos con empresas de manufactura y servicios que facturan seis cifras o más al año. Formamos a sus equipos para integrar IA en procesos concretos y evaluamos el impacto en sus KPIs.',
                  'We work with manufacturers and service companies generating six figures or more in annual revenue. We train teams to integrate AI into specific workflows and measure the impact on operational KPIs.',
                )}
              </p>
              <a className="primary" href={href('contact')}>
                {c.talk}
                <ArrowUpRight />
              </a>
            </div>
            <Art id="key" />
          </div>
          <Pipeline />
          <Services />
        </div>
      )
    case 'about':
      return (
        <div className="inside">
          <div className="pageIntro">
            <div>
              <span>Econ · Coding · EdTech</span>
              <h1>
                Mario <em>Ibarra.</em>
              </h1>
              <p>
                {t(
                  'Estudio Economía en Monterrey, México. Fundé ',
                  'I study economics in Monterrey, Mexico. I founded ',
                )}
                <mark>Cuantly AI</mark> {t('y', 'and')} <mark>Jarnes</mark>.
              </p>
              <div className="actions">
                <Social />
                <a className="primary" href={href('blog')}>
                  {c.notes}
                  <ArrowRight />
                </a>
              </div>
            </div>
            <Art id="reader" />
          </div>
          <section className="split">
            <Bio />
            <Stack />
          </section>
          <div className="textRow">
            <Art id="headphones" />
            <div>
              <h2>Building in public</h2>
              <p>
                {t(
                  'Documento mis decisiones de diseño, las pruebas que ejecuto en mi red local y los resultados que obtengo al coordinar agentes de IA.',
                  'I document system design decisions, tests on my home network and results from multi-agent workflows.',
                )}
              </p>
              <a className="noteLink" href={href('lab')}>
                Home Lab <ArrowRight />
              </a>
            </div>
          </div>
          <Honors />
        </div>
      )
    case 'contact':
      return <ContactPage />
    default:
      return null
  }
}
