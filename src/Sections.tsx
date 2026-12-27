import { useState } from 'react'
import {
  LayoutGrid,
  List,
  GalleryHorizontal,
  Plus,
  Mail,
  Copy,
  Check,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
} from 'lucide-react'
import { useSite } from './store'
import { Art, Cover, Reel, Social, showcase } from './hero'
import { mail, two } from './content'
import { Stack, Bio } from './components/Profile'
import { Pipeline } from './components/Pipeline'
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

export function Projects() {
  const { work, c, t, v, href } = useSite()
  const [mode, setMode] = useState([5, 7].includes(v) ? 'list' : 'grid')
  const options = [
    { id: 'grid', label: t('Cuadrícula', 'Grid'), Icon: LayoutGrid },
    { id: 'list', label: t('Lista', 'List'), Icon: List },
    { id: 'reel', label: t('Carrusel', 'Carousel'), Icon: GalleryHorizontal },
  ]
  return (
    <section className="projects" id="projects">
      <div className="projectHeading">
        <h2>
          {c.projects} <span>{two(work.length)}</span>
        </h2>
        <div
          className="viewModes"
          role="group"
          aria-label={t('Vista de proyectos', 'Project view')}
        >
          {options.map(({ id, label, Icon }) => (
            <button
              key={id}
              aria-label={label}
              title={label}
              aria-pressed={mode === id}
              onClick={() => setMode(id)}
            >
              <Icon />
            </button>
          ))}
        </div>
      </div>
      {mode === 'reel' ? (
        <Reel />
      ) : (
        <div className={mode === 'list' ? 'showList' : 'showGrid'}>
          {work.map((p, i) => (
            <a key={p.id} className="project" href={href('project/' + p.id)}>
              <Cover p={p} lazy={i > 2} />
              <div className="projectLabel">
                <h3 className={'brandName name-' + p.id}>{p.name}</h3>
                <p>{p.lead}</p>
              </div>
              <span className="read">
                <Plus />
              </span>
            </a>
          ))}
        </div>
      )}
    </section>
  )
}

export function BlogPreview() {
  const { c, t, blog, href } = useSite()
  return (
    <section id="blog" className="homeBlog">
      <div className="projectHeading">
        <h2>{c.notes}</h2>
        <a className="noteLink" href={href('blog')}>
          {t('Ver el blog', 'View blog')} <ArrowRight />
        </a>
      </div>
      <div className="homeNotes">
        {blog.slice(0, 3).map((post) => (
          <a key={post.slug} className="homeNote" href={href('post/' + post.slug)}>
            <span className="noteImage">
              <Art id={post.art} />
            </span>
            <span className="noteDetails">
              <small>
                {post.category} · {post.tech}
              </small>
              <strong>{post.title}</strong>
              <span>{post.intro}</span>
            </span>
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  )
}

export function Services() {
  const { c, href } = useSite()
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
            <p>{item.body}</p>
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
            page === 'lab'
              ? 'Mis experimentos con modelos, agentes y redes locales.'
              : 'Larping de investigador de IA. Pruebo modelos, orquesto agentes y programo con lo que tengo en mi red local.',
            page === 'lab'
              ? 'My experiments with models, agents and local networks.'
              : 'Larping as an AI researcher. I test models, orchestrate agents and write code on my local network.',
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
          const article = blog.find(
            (post) => post.slug === ['contexto-agentes', 'fine-tuning-contexto'][i],
          )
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
        <a href={href('#home')}>Mario Ibarra</a>
        <a href="#home">
          {t('Volver arriba', 'Back to top')} <ArrowUp />
        </a>
      </div>
    </>
  )
}

export function Sections() {
  const { c, t, v } = useSite()
  return (
    <main className="wrap portfolio">
      {!showcase(v) && <Projects />}
      <aside className="stats">
        <div>
          <b>120+</b>
          {c.workCount}
        </div>
        <div>
          <b>10k+</b>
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
      <Footer />
    </main>
  )
}
