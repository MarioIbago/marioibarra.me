import { useState } from 'react'
import {
  LayoutGrid,
  List,
  Plus,
  Mail,
  Copy,
  Check,
  BookOpen,
  Braces,
  Workflow,
  Globe,
  Network,
  Cpu,
  Download,
  FileCode2,
  Layers3,
  CodeXml,
} from 'lucide-react'
import { useSite } from './store'
import { Cover } from './hero'
import { mail, two } from './content'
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
function Projects() {
  const { work, c, t, v, show } = useSite()
  const [list, toggle] = useState(v === 2 || v === 5 || v === 6)
  return (
    <section className="projects" id="projects">
      <div className="projectHeading">
        <h2>
          {c.projects} <span>{two(work.length)}</span>
        </h2>
        <div className="viewModes">
          <button
            aria-label={t('Cuadrícula', 'Grid')}
            aria-pressed={!list}
            onClick={() => toggle(false)}
          >
            <LayoutGrid />
          </button>
          <button aria-label={t('Lista', 'List')} aria-pressed={list} onClick={() => toggle(true)}>
            <List />
          </button>
        </div>
      </div>
      <div className={list ? 'showList' : 'showGrid'}>
        {work.map((p, i) => (
          <button key={p.id} className="project" onClick={() => show(p)}>
            <Cover p={p} lazy={i > 1} />
            <div className="projectLabel">
              <h3>{p.name}</h3>
              <p>{p.lead}</p>
            </div>
            <span className="read">
              <Plus />
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
function Services() {
  const { c, t, show } = useSite()
  return (
    <>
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
      <section id="services">
        <div className="projectHeading">
          <h2>{c.service}</h2>
          <button className="primary" onClick={() => show('contact')}>
            <Mail />
            {c.talk}
          </button>
        </div>
        <div className="columns">
          {c.steps.map((item, i) => {
            const Icon = [Workflow, CodeXml, Globe][i]
            return (
              <article key={i}>
                <Icon />
                <h3>{item.name}</h3>
                <p>{item.body}</p>
              </article>
            )
          })}
        </div>
      </section>
      <section id="lab" className="split">
        <div className="labIntro">
          <h2>Home Lab</h2>
          <p>
            {t(
              'Mis experimentos con modelos, agentes y redes locales.',
              'My experiments with models, agents and local networks.',
            )}
          </p>
          <img src="/img/chip.webp" loading="lazy" alt="" />
        </div>
        <div className="experiments">
          {c.experiments.map((item, i) => {
            const Icon = i === 0 ? Network : Cpu
            return (
              <article key={i}>
                <h3>
                  <Icon />
                  {item.name}
                </h3>
                <p>{item.body}</p>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}
function Blog() {
  const { t, blog, show } = useSite()
  return (
    <section id="blog">
      <h2>{t('Blog y código', 'Blog & code')}</h2>
      <div className="split blog">
        <div>
          {blog.map((post, i) => (
            <button className="post" key={post.file} onClick={() => show(post)}>
              {i === 0 ? <BookOpen /> : <Braces />}
              <span>
                <small>{post.lang}</small>
                <strong>{post.title}</strong>
              </span>
              <Plus />
            </button>
          ))}
        </div>
        <div className="snippet">
          <div>
            <FileCode2 />
            buscar.py
            <a href="/code/buscar.py" download>
              <Download />
              {t('Descargar', 'Download')}
            </a>
          </div>
          <pre>
            <code>
              <b>def</b> search(text, query, k=<i>3</i>):{'\n'} wanted = terms(query){'\n'} sections
              = re.split({"r'\\n\\s*\\n'"},{'\n'} text.strip()){'\n'}{' '}
              <i># {t('Ordenar por coincidencias', 'Rank by keyword matches')}</i>
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}
export function Sections() {
  const { c, t, v } = useSite()
  return (
    <main className="wrap">
      {![7, 10].includes(v) && <Projects />}
      <Services />
      <Blog />
      <section className="split" id="about">
        <div>
          <h2>{c.bio}</h2>
          <p>
            {t(
              'Estudio Economía y programo. Mi background en matemáticas y tutorías me llevó a crear Cuantly. Hoy alterno entre desarrollar productos, enseñar IA a equipos y probar modelos en mi Home Lab.',
              'I study economics and write software. My background in math and tutoring led me to build Cuantly. These days I split my time between building products, teaching teams to use AI and testing models in my home lab.',
            )}
          </p>
        </div>
        <div className="stack">
          <h3>
            <Layers3 /> Tech stack
          </h3>
          <div>
            {[
              'TypeScript',
              'React',
              'Python',
              'SQL',
              'Node.js',
              'Firebase',
              'Git',
              t('Redes', 'Networking'),
            ].map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      </section>
      <footer id="contact">
        <div>
          <h2>{c.talk}</h2>
          <a href={'mailto:' + mail}>{mail}</a>
        </div>
        <div>
          <a className="primary" href={'mailto:' + mail}>
            <Mail />
            {t('Escríbeme', 'Email me')}
          </a>
          <CopyEmail />
        </div>
      </footer>
      <div className="end">
        <a href="#home">Mario Ibarra</a>
        <a href="#home">{t('Volver al inicio', 'Back to top')}</a>
      </div>
    </main>
  )
}
