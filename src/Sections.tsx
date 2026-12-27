import { useState } from 'react'
import { Mail, Copy, Check, ArrowRight, ArrowUp } from 'lucide-react'
import { useSite } from './store'
import { Art, Social } from './hero'
import { Projects } from './components/Projects'
import { JarnesLink } from './components/JarnesLink'
import { mail } from './content'
import { Stack, Bio } from './components/Profile'
import { Pipeline } from './components/Pipeline'
import { JournalFeature } from './pages/Journal'
import { Honors } from './components/Honors'
import './sections.css'

export function CopyEmail() {
  const { t } = useSite()
  const [state, set] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(mail)
      set('ok')
    } catch {
      set('manual')
    }
    setTimeout(() => set(''), 2500)
  }
  return (
    <button className="copy" onClick={copy} aria-live="polite">
      {state === 'ok' ? <Check /> : <Copy />}
      {state === 'manual'
        ? t('Selecciona el correo para copiarlo', 'Select the email to copy it')
        : state
          ? t('Copiado', 'Copied')
          : t('Copiar', 'Copy')}
    </button>
  )
}

export function BlogPreview() {
  return (
    <section id="blog" className="homeBlog">
      <JournalFeature />
    </section>
  )
}

export function Services() {
  const { c, href, t } = useSite()
  return (
    <section id="services">
      <div className="projectHeading">
        <h2>{c.service}</h2>
        <a className="primary" href={href('contact')}>
          <Mail />
          {c.talk}
        </a>
      </div>
      <div className="columns">
        {c.steps.map((item, i) => (
          <article key={i}>
            <Art id={['chat', 'key', 'folder'][i]} />
            <h3>{item.name}</h3>
            <p>
              {i === 0 && (
                <>
                  {t('En ', 'At ')}
                  <JarnesLink />
                </>
              )}
              {item.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Lab() {
  const { c, t, blog, href, page } = useSite()
  return (
    <section id="lab" className="split">
      <div className="labIntro">
        <h2>{page === 'lab' ? t('Experimentos', 'Experiments') : 'Home Lab'}</h2>
        <p>
          {t(
            'En mi intranet alojo servicios para casa, evalúo modelos de lenguaje y uso Cloudflare Tunnel para probar microservicios en staging.',
            'I host household services on my intranet, evaluate language models and use Cloudflare Tunnel to test microservices in staging.',
          )}
        </p>
        <Art id="chip" />
        {page !== 'lab' && (
          <a className="noteLink" href={href('lab')}>
            {t('Explorar mi Home Lab', 'Explore my Home Lab')} <ArrowRight />
          </a>
        )}
      </div>
      <div className="experiments">
        {c.experiments.map((item, i) => {
          const article = i === 0 ? blog[0] : undefined
          return (
            <article key={i}>
              <h3>
                <Art id={i === 0 ? 'server' : 'disk'} />
                {item.name}
              </h3>
              <p>{item.body}</p>
              {article && (
                <a className="noteLink" href={href('post/' + article.slug)}>
                  {article.title} <ArrowRight />
                </a>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function Footer() {
  const { c, t, href } = useSite()
  return (
    <>
      <footer id="contact">
        <div>
          <h2>{c.talk}</h2>
          <a href={'mailto:' + mail}>{mail}</a>
        </div>
        <div className="footerActions">
          <a className="primary" href={'mailto:' + mail}>
            <Mail />
            {t('Escríbeme', 'Email me')}
          </a>
          <CopyEmail />
          <Social />
        </div>
      </footer>
      <div className="end">
        <a href={href('#home')}>{t('Mario Ibarra Gómez', 'Mario Ibarra Gomez')}</a>
        <a href="#home">
          {t('Volver arriba', 'Back to top')} <ArrowUp />
        </a>
      </div>
    </>
  )
}

export function Sections() {
  const { c } = useSite()
  return (
    <main className="wrap portfolio">
      <Projects />
      <aside className="stats">
        <div>
          <b>+120</b>
          {c.workCount}
        </div>
        <div>
          <b>+20k</b>
          {c.impressions}
        </div>
      </aside>
      <BlogPreview />
      <Services />
      <Pipeline />
      <Lab />
      <section className="split" id="about">
        <Bio />
        <Stack />
      </section>
      <Honors />
      <Footer />
    </main>
  )
}
