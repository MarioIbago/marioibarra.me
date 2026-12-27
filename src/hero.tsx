import { useState } from 'react'
import {
  Mail,
  Globe,
  Menu,
  X,
  Folder,
  FlaskConical,
  BookOpen,
  User,
  House,
  Layers,
  ChevronLeft,
  ChevronRight,
  Workflow,
  MapPin,
  Code2,
} from 'lucide-react'
import { shot, caption, linkedin, type Project } from './content'
import { useSite } from './store'

export const showcase = (v: number) => [2, 10].includes(v)
export function Social() {
  return (
    <a className="linkedin" href={linkedin} target="_blank" rel="noreferrer">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46zM5.32 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.1 20.45H3.55V9H7.1zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
      </svg>
      LinkedIn
    </a>
  )
}
export function Header() {
  const { t, c, lang, changeLang, page, href } = useSite()
  const [menu, setMenu] = useState(false)
  const links = [
    { id: 'projects', label: c.projects, Icon: Layers },
    { id: 'blog', label: c.notes, Icon: BookOpen },
    { id: 'lab', label: 'Lab', Icon: FlaskConical },
    { id: 'services', label: c.service, Icon: Workflow },
    { id: 'about', label: c.bio, Icon: User },
  ]
  return (
    <header
      id="home"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setMenu(false)
      }}
    >
      <div className="wrap nav">
        <a
          className="logo"
          href={href('#home')}
          aria-label={t('Mario Ibarra · Inicio', 'Mario Ibarra · Home')}
          onClick={() => setMenu(false)}
        >
          mi.
        </a>
        <nav aria-label={t('Principal', 'Main')}>
          {links.map((l) => (
            <a
              key={l.id}
              href={href(l.id)}
              aria-current={l.id.replace('#', '') === page ? 'page' : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="language"
            onClick={changeLang}
            aria-label={t('Switch to English', 'Cambiar a español')}
          >
            <Globe />
            {lang.toUpperCase()}
            <span className="flip">/ {lang === 'es' ? 'EN' : 'ES'}</span>
          </button>
          <a className="contact" href={href('contact')}>
            <Mail />
            {c.contact}
          </a>
          <button
            className="hamburger"
            onClick={() => setMenu(!menu)}
            aria-label={t('Menú', 'Menu')}
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        {menu && (
          <nav
            className="mobileNav"
            aria-label={t('Menú móvil', 'Mobile menu')}
            onClick={() => setMenu(false)}
          >
            {page !== 'home' && (
              <a href={href('#home')}>
                <House />
                {t('Inicio', 'Home')}
              </a>
            )}
            {links.map(({ id, label, Icon }) => (
              <a href={href(id)} key={id}>
                <Icon />
                {label}
              </a>
            ))}
            <Social />
            <a href={href('contact')}>
              <Mail />
              {c.contact}
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
export const topics = ['Coding', 'Tech', 'EdTech'] as const
export function Art({ id, extra = '' }: { id: string; extra?: string }) {
  return (
    <img
      src={'/img/' + id + '.webp'}
      alt=""
      draggable={false}
      className={'art art-' + id + ' ' + extra}
    />
  )
}
export function Lights() {
  return (
    <div className="lights" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  )
}
function Identity() {
  const { t, c, v, href, lang } = useSite()
  return (
    <div className="identity">
      <h1>
        Mario <em>Ibarra.</em>
      </h1>
      <p>
        {lang === 'es' ? (
          <>
            Desarrollo soluciones <span className="inkAccent">impulsadas por IA.</span>
          </>
        ) : (
          <>
            I build <span className="inkAccent">AI-powered</span> solutions.
          </>
        )}
      </p>
      <div className="bios">
        <div>
          Econ <span>·</span> Founder{' '}
          <a href="https://www.cuantly.com/" target="_blank" rel="noreferrer">
            @CuantlyAI
          </a>{' '}
          {t('y', '&')}{' '}
          <a href="https://www.jarnes.mx/" target="_blank" rel="noreferrer">
            @Jarnes
          </a>
        </div>
        <div className="location">
          <MapPin />
          Monterrey, MX <img alt={t('México', 'Mexico')} src="/img/mx.svg" />
        </div>
      </div>
      <div className="actions">
        {showcase(v) ? (
          <a href={href('blog')} className="primary">
            <BookOpen />
            {c.notes}
          </a>
        ) : (
          <a href={href('projects')} className="primary">
            <Folder />
            {c.see}
          </a>
        )}
        <Social />
      </div>
    </div>
  )
}
function Subjects() {
  const { href } = useSite()
  return (
    <div className="subjects">
      <a className="building" href={href('blog')}>
        <Code2 />
        Building in public
      </a>
      <div>
        {topics.map((s, i) => (
          <a key={s} href={href('blog/' + s)}>
            <Art id={['key', 'server', 'book'][i]} />
            {s}
          </a>
        ))}
      </div>
    </div>
  )
}
export function Cover({ p, lazy = true }: { p: Project; lazy?: boolean }) {
  return (
    <div className={'cover ' + p.id} style={{ backgroundColor: p.color }}>
      <img loading={lazy ? 'lazy' : 'eager'} alt={p.name + ' · ' + caption(p)} src={shot(p)} />
    </div>
  )
}
export function Reel() {
  const { t, work, c, href } = useSite()
  const [index, to] = useState(0)
  const p = work[index]
  return (
    <div className="reel">
      <a className="screen" href={href('project/' + p.id)} aria-label={c.open + ' · ' + p.name}>
        <Cover p={p} lazy={false} />
      </a>
      <div className="reelInfo">
        <div aria-live="polite">
          <h2 className={'brandName name-' + p.id}>{p.name}</h2>
          <p>{p.lead}</p>
        </div>
        <a className="primary" href={href('project/' + p.id)}>
          {c.open}
        </a>
      </div>
      <div className="thumbs">
        <button
          aria-label={t('Proyecto anterior', 'Previous project')}
          onClick={() => to((index + work.length - 1) % work.length)}
        >
          <ChevronLeft />
        </button>
        {work.map((it, i) => (
          <button
            className="thumb"
            aria-label={it.name}
            key={it.id}
            aria-pressed={index === i}
            onClick={() => to(i)}
          >
            <img src={shot(it)} alt="" />
          </button>
        ))}
        <button
          aria-label={t('Siguiente proyecto', 'Next project')}
          onClick={() => to((index + 1) % work.length)}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  )
}
function Scene() {
  const { v, href, t } = useSite()
  const [swapped, set] = useState(false)
  const base = v === 5 ? 'reader' : 'mac'
  const art = swapped ? (base === 'mac' ? 'reader' : 'mac') : base
  return (
    <div className="scene">
      <div className="wash" />
      <button
        className="mascot"
        onClick={() => set(!swapped)}
        aria-label={t('Cambiar pose de la mascota', 'Change mascot pose')}
        aria-pressed={swapped}
      >
        <Art id={art} key={art} />
      </button>
      {v !== 10 && v !== 2 && (
        <>
          <a className="float f1" href={href('blog/Coding')} aria-label="Coding">
            <Art id={v === 5 ? 'camera' : 'key'} />
          </a>
          <a className="float f2" href={href('blog/EdTech')} aria-label="EdTech">
            <Art id={v === 5 ? 'disk' : 'book'} />
          </a>
        </>
      )}
    </div>
  )
}
function Showcase() {
  return (
    <div className="wrap showcase" id="projects">
      <aside>
        <Lights />
        <Scene />
        <Identity />
      </aside>
      <Reel />
    </div>
  )
}
function Intro() {
  const { v, c, href, blog } = useSite()
  if (showcase(v)) return <Showcase />
  if (v === 6)
    return (
      <div className="wrap hub">
        <Identity />
        <div className="blocks">
          <a href={href('blog')}>
            <Art id="reader" />
            {c.notes}
          </a>
          <a href={href('lab')}>
            <Art id="server" />
            Home Lab
          </a>
          <a href={href('projects')}>
            <Art id="mac" />
            {c.projects}
          </a>
          <a href={href('contact')}>
            <Art id="chat" />
            {c.talk}
          </a>
        </div>
      </div>
    )
  if (v === 8)
    return (
      <div className="wrap collage">
        <div className="heroCard">
          <Identity />
          <Scene />
        </div>
        <a className="newPost" href={href('post/' + blog[0].slug)}>
          <Art id="reader" />
          <span>
            {blog[0].category} · {blog[0].tech}
          </span>
          <strong>{blog[0].title}</strong>
        </a>
        <a className="labCard" href={href('lab')}>
          <Art id="server" />
          Home Lab
        </a>
      </div>
    )
  return (
    <div className="wrap lead">
      {v === 4 && (
        <div className="titlebar">
          <Lights />
          <span>marioibarra.me</span>
        </div>
      )}
      <Identity />
      <Scene />
      {v === 7 && (
        <div className="devMenu">
          <a href={href('blog/Coding')}>
            <Art id="key" />
            Coding
          </a>
          <a href={href('lab')}>
            <Art id="server" />
            Home Lab
          </a>
          <a href={href('blog/EdTech')}>
            <Art id="book" />
            EdTech
          </a>
        </div>
      )}
    </div>
  )
}
export function Hero() {
  return (
    <div className="hero">
      <Header />
      <Intro />
      <div className="wrap">
        <Subjects />
      </div>
    </div>
  )
}
