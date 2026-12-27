import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Mail, ArrowRight } from 'lucide-react'
import { useSite } from '../store'
import { mail, type Post, type Project } from '../content'
import { Projects } from '../components/Projects'
import { Services, Lab, CopyEmail } from '../Sections'
import { HarnessArticle } from '../components/HarnessArticle'
import { ProjectCase } from './ProjectCase'
import { Honors } from '../components/Honors'
import { Art, Social } from '../hero'
import { Stack, Bio } from '../components/Profile'
import { Pipeline } from '../components/Pipeline'
import { Journal } from './Journal'

function LabPage() {
  const { t, href } = useSite()
  return (
    <div className="inside labPage">
      <div className="pageIntro">
        <div>
          <span>Building in public</span>
          <h1>
            Home <em>Lab.</em>
          </h1>
          <p>
            {t('En mi red local construyo un ', 'On my local network I’m building an ')}
            <mark>AI harness</mark>
            {t(
              ' para coordinar agentes. También hago fine-tuning y evalúo mi modelo de matemáticas con problemas de olimpiada.',
              ' for multi-agent orchestration. I also fine-tune a math model and benchmark it on olympiad problems.',
            )}
          </p>
        </div>
        <Art id="server" />
      </div>
      <Lab />
      <div className="benchmark">
        <div>
          <small>{t('Prueba propia · Cuantly', 'My own test · Cuantly')}</small>
          <h2>{t('+10 puntos porcentuales', '+10 percentage points')}</h2>
        </div>
        <div>
          <p>
            {t(
              'En una prueba local con problemas de AIME 2024 y 2025, mi modelo Cuantly tuvo una tasa de aciertos 10 puntos porcentuales mayor que la del modelo de Google que probé.',
              'In a local test on problems from AIME 2024 and 2025, my Cuantly model had an accuracy rate 10 percentage points higher than the Google model I tested.',
            )}
          </p>
          <small>
            {t(
              'Es una medición personal. Falta documentar la versión de Google, el conjunto exacto de problemas y el número de intentos.',
              'This is a personal measurement. The Google version, exact problem set and number of attempts still need to be documented.',
            )}
          </small>
          <details>
            <summary>{t('Cómo leer el benchmark', 'How to read the benchmark')}</summary>
            <p>
              {t(
                'Como referencia aparte, Google publicó un 88% para Gemini 2.5 Pro (GA) en AIME 2025 con un intento por problema. Esa publicación no permite verificar la diferencia que medí.',
                'For separate context, Google reported 88% for Gemini 2.5 Pro (GA) on AIME 2025, single attempt. That published score cannot confirm the difference I measured.',
              )}
            </p>
            <a
              className="noteLink"
              href="https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Pro-Model-Card.pdf#page=5"
              target="_blank"
              rel="noreferrer"
            >
              {t('Ficha de Google DeepMind', 'Google DeepMind model card')} <ArrowUpRight />
            </a>
          </details>
        </div>
      </div>
      <a className="back" href={href('post/ai-harness')}>
        {t('Leer sobre mi AI harness', 'Read about my agent harness')} <ArrowRight />
      </a>
    </div>
  )
}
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
          {t('¿Qué tienes', 'What’s on')} <em>{t('en mente?', 'your mind?')}</em>
        </h1>
        <p>
          {t(
            'Cuéntame qué estás construyendo, cómo lo haces hoy y dónde te vendría bien una mano.',
            'Tell me what you’re building, how it works today and where you could use a hand.',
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
              <span>Jarnes</span>
              <h1>
                {t('IA para', 'AI for')} <em>{t('tu equipo.', 'your team.')}</em>
              </h1>
              <p>
                {t(
                  'En Jarnes implementamos IA en los procesos de tu empresa. Capacitamos a cada área y medimos el cambio en sus KPIs.',
                  'At Jarnes we integrate AI into business workflows, train each department and track the impact on operational KPIs.',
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
                  'Estudio Economía en Monterrey, MX. Soy founder de ',
                  'I study economics in Monterrey, MX. I’m a founder of ',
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
                  'Me gusta compartir cómo programo, desde un script para subtítulos hasta los experimentos con agentes que corro en mi red.',
                  'I like sharing how I code, from a script for captions to the agent experiments I run on my network.',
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
