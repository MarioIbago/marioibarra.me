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
  ArrowUpRight,
  Workflow,
  MapPin,
  Code2,
} from 'lucide-react'
import { ThemeToggle } from './components/ThemeToggle'
import { postDate } from './posts'
import { linkedin } from './content'
import { useSite } from './store'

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
          <img src="/m.webp" width="46" height="46" alt="m." />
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
          <ThemeToggle />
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
export function Art({ id, extra = '' }: { id: string; extra?: string }) {
  const variants = [
    200,
    ...(['mac', 'reader'].includes(id) ? [420] : []),
    ...(id === 'mac' ? [640] : []),
  ]
  return (
    <img
      src={'/img/' + id + '.webp'}
      srcSet={[
        ...variants.map((width) => '/thumb/' + id + '-' + width + '.webp ' + width + 'w'),
        '/img/' +
          id +
          '.webp ' +
          (id === 'mac'
            ? 990
            : id === 'reader'
              ? 888
              : id === 'chip'
                ? 621
                : id === 'folder'
                  ? 620
                  : id === 'calc'
                    ? 538
                    : id === 'chat'
                      ? 534
                      : id === 'disk'
                        ? 545
                        : 550) +
          'w',
      ].join(', ')}
      sizes={
        id === 'mac'
          ? '(max-width:680px) 40vw, min(21.2vw,305px)'
          : id === 'reader'
            ? '(max-width:680px) 17vw, 160px'
            : '(max-width:680px) 17vw, 142px'
      }
      alt=""
      width={id === 'mac' ? 990 : 550}
      height={id === 'mac' ? 983 : 550}
      draggable={false}
      loading={['disk', 'folder', 'chip', 'chat', 'headphones'].includes(id) ? 'lazy' : 'eager'}
      fetchPriority={id === 'mac' ? 'high' : 'auto'}
      decoding="async"
      className={'art art-' + id + ' ' + extra}
    />
  )
}
function Identity() {
  const { t, c, href, lang } = useSite()
  return (
    <div className="identity">
      <a className="building" href={href('blog')}>
        <Code2 />
        Building in public
      </a>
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
          Monterrey, MX{' '}
          <img alt={t('México', 'Mexico')} src="/thumb/mx.webp" width="24" height="18" />
        </div>
      </div>
      <div className="actions">
        <a href="#projects" className="primary">
          <Folder />
          {c.see}
        </a>
        <Social />
      </div>
    </div>
  )
}
function Scene() {
  const { href, t } = useSite()
  const [reading, setReading] = useState(false)
  return (
    <div className="scene">
      <button
        className="mascot"
        onClick={() => setReading(!reading)}
        aria-label={t('Cambiar pose de la mascota', 'Change mascot pose')}
        aria-pressed={reading}
      >
        <Art id={reading ? 'reader' : 'mac'} key={String(reading)} />
      </button>
      <a className="float f1" href={href('post/ai-harness')} aria-label="AI harness">
        <Art id="key" />
      </a>
      <a className="float f2" href={href('project/cuantly')} aria-label="Cuantly">
        <Art id="book" />
      </a>
    </div>
  )
}

export function Hero() {
  const { c, t, href, blog } = useSite()
  const [latest] = blog
  return (
    <div className="wrap hero">
      <div className="lead">
        <Identity />
        <Scene />
      </div>
      <div className="shortcuts">
        <a href={href('blog')}>
          <Art id="reader" />
          <span>
            <strong>{c.notes}</strong>
            <small>
              <span>AI harness · </span>
              {latest.minutes} min · <time dateTime={latest.published}>{postDate(latest, t)}</time>
            </small>
          </span>
          <ArrowUpRight />
        </a>
        <a href={href('lab')}>
          <Art id="server" />
          <span>
            <strong>Home Lab</strong>
            <small>
              <span>
                {t('Modelos, agentes y redes locales', 'Models, agents and local networks')}
              </span>
              <span className="labShort">{t('IA y redes locales', 'AI and local networks')}</span>
            </small>
          </span>
          <ArrowUpRight />
        </a>
      </div>
    </div>
  )
}
