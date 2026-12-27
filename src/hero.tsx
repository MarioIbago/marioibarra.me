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
  Monitor,
  Layers,
  FileText,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  GraduationCap,
  ChartNoAxesCombined,
  Workflow,
  ScanLine,
  Clapperboard,
  Asterisk,
  Files,
} from 'lucide-react'
import { two, shot, caption, type Project } from './content'
import { useSite } from './store'
export function useLinks() {
  const { c } = useSite()
  return [
    { target: '#projects', label: c.projects, Icon: Layers },
    { target: '#lab', label: c.lab, Icon: FlaskConical },
    { target: '#blog', label: c.notes, Icon: BookOpen },
    { target: '#about', label: c.bio, Icon: User },
  ]
}
export function Header() {
  const { t, v, c, lang, changeLang, show } = useSite()
  const links = useLinks()
  const [menu, setMenu] = useState(false)
  const branding = [
    null,
    'mi.',
    <>
      MI<b>/</b>
    </>,
    <>
      <Asterisk />
      mi.
    </>,
    <>
      <Monitor />
      Mario Ibarra
    </>,
    <>
      mi<span>_</span>
    </>,
    'Mario Ibarra',
    'Mario Ibarra',
    'Mario Ibarra',
    <>
      <Clapperboard />
      Mario Ibarra
    </>,
    <>
      <Files />
      Mario Ibarra
    </>,
  ]
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setMenu(false)
      }}
    >
      <div className="wrap nav">
        <a
          className="logo"
          href="#home"
          aria-label={t('Mario Ibarra · Inicio', 'Mario Ibarra · Home')}
          onClick={() => setMenu(false)}
        >
          {branding[v]}
        </a>
        <nav aria-label={t('Principal', 'Main')}>
          <a href="#projects">{c.projects}</a>
          <a href="#services">{c.service}</a>
          {links.slice(1).map((l) => (
            <a href={l.target} key={l.target}>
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
          <button className="contact" onClick={() => show('contact')}>
            <Mail />
            {c.contact}
          </button>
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
            {links.map(({ target, label, Icon }) => (
              <a href={target} key={target}>
                <Icon />
                {label}
              </a>
            ))}
            <a href="#services">
              <Workflow />
              {c.service}
            </a>
            <button onClick={() => show('contact')}>
              <Mail />
              {c.contact}
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
function Name() {
  const { v } = useSite()
  return (
    <h1>
      Mario <em>Ibarra{[1, 2].includes(v) && <span>.</span>}</em>
    </h1>
  )
}
function Actions() {
  const { v, c, show } = useSite()
  const minimal = [6, 8, 9].includes(v)
  return (
    <div className="actions">
      <a className="primary" href="#projects">
        {v === 1 && <Folder />}
        {minimal ? c.projects : c.see}
      </a>
      {v === 1 ? (
        <button onClick={() => show('contact')}>
          <Mail />
          {c.talk}
        </button>
      ) : (
        <a href="#lab">{minimal ? c.lab : c.explore}</a>
      )}
      {minimal && <a href="#blog">Blog</a>}
    </div>
  )
}
function Shortlist() {
  const { c, work, show } = useSite()
  return (
    <div className="shortlist">
      <strong>{c.projects} / Apps</strong>
      {work.slice(0, 3).map((p, i) => {
        const Icon = [GraduationCap, ChartNoAxesCombined, Workflow][i]
        return (
          <button onClick={() => show(p)} key={p.id}>
            <i>
              <Icon />
            </i>
            <span>
              {p.name}
              <small>{p.kind}</small>
            </span>
            <ChevronRight />
          </button>
        )
      })}
    </div>
  )
}
function Rail() {
  const links = useLinks()
  const { v, t } = useSite()
  return (
    <aside className="rail">
      {[
        { target: '#home', Icon: v === 4 ? Monitor : House, label: t('Inicio', 'Home') },
        ...links,
      ].map(({ target, Icon, label }, idx) => {
        const Symbol = v === 4 && idx > 0 ? (idx < 3 ? Folder : FileText) : Icon
        return (
          <a href={target} key={target} title={label} aria-label={label}>
            <Symbol />
            {v === 4 && label}
          </a>
        )
      })}
    </aside>
  )
}
function Finder() {
  const { t, c } = useSite()
  return (
    <div className="wrap desktop">
      <Rail />
      <div className="window left">
        <div className="windowTitle">
          <i />
          <span>Mario Ibarra · {t('Inicio', 'Home')}</span>
          <i />
        </div>
        <div className="windowBody">
          <Name />
          <p>{c.intro}</p>
          <Actions />
        </div>
        <img className="folder" src="/img/folder.webp" alt="" />
      </div>
      <div className="window right">
        <div className="windowTitle">
          <i />
          <span>{c.projects}</span>
          <i />
        </div>
        <Shortlist />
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
function Index() {
  const { c, work, show, t } = useSite()
  const [focus, setFocus] = useState(0)
  const p = work[focus]
  return (
    <div className="wrap indexHero" id="projects">
      <div className="indexIntro">
        <Name />
        <p>{c.intro}</p>
      </div>
      <div className="catalog" role="group" aria-label={c.projects}>
        {work.map((item, i) => (
          <button
            key={item.id}
            onFocus={() => setFocus(i)}
            onClick={() => setFocus(i)}
            aria-pressed={i === focus}
          >
            <span>{two(i + 1)}</span>
            {item.name}
            {i === focus && <ChevronRight />}
          </button>
        ))}
      </div>
      <button className="featured" aria-label={c.open + ' · ' + p.name} onClick={() => show(p)}>
        <Cover p={p} lazy={false} />
        <span>
          {p.name} <small>{t('Ver ficha', 'Details')}</small>
        </span>
      </button>
    </div>
  )
}
function Canvas() {
  const { t, work, c, show } = useSite()
  const [index, to] = useState(0)
  const links = useLinks(),
    p = work[index]
  return (
    <div className="wrap canvas" id="projects">
      <aside>
        <div className="lights">
          <i />
          <i />
          <i />
        </div>
        <img src="/img/mac.webp" alt="" />
        <Name />
        <p>{c.intro}</p>
        <div className="sideNav">
          {links.map(({ target, Icon, label }) => (
            <a key={target} href={target}>
              <Icon />
              {label}
            </a>
          ))}
        </div>
      </aside>
      <div className="reel">
        <button className="screen" onClick={() => show(p)} aria-label={c.open + ' · ' + p.name}>
          <Cover p={p} lazy={false} />
        </button>
        <div className="reelInfo">
          <h2>{p.name}</h2>
          <button className="primary" onClick={() => show(p)}>
            {c.open}
          </button>
        </div>
        <div className="thumbs">
          <button
            aria-label={t('Proyecto anterior', 'Previous project')}
            onClick={() => to((index + 5) % 6)}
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
            onClick={() => to((index + 1) % 6)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  )
}
function Intro() {
  const { v, c, t, work, show } = useSite()
  if (v === 7) return <Index />
  if (v === 10) return <Canvas />
  if (v === 4) return <Finder />
  if (v === 6 || v === 9)
    return (
      <div className="photo">
        <div className="wrap panorama">
          <Name />
          <div>
            <p>{c.intro}</p>
            <Actions />
          </div>
          {v === 9 && <div className="sprockets" aria-hidden="true" />}
        </div>
      </div>
    )
  if (v === 8)
    return (
      <div className="wrap ink">
        <div>
          <Name />
          <p>{c.intro}</p>
        </div>
        <div>
          <img className="drawing" src="/img/ink.webp" alt="" />
          <Actions />
        </div>
        <button className="taped" onClick={() => show(work[0])} aria-label={c.open + ' Cuantly'}>
          <Cover p={work[0]} lazy={false} />
        </button>
      </div>
    )
  const model = ['', 'mac', 'chrome', 'star', '', 'chip'][v]
  return (
    <div className="wrap intro">
      {v === 5 && <Rail />}
      <div className="hello">
        <Name />
        <p>
          {c.intro}
          {v === 1 && (
            <>
              <br /> {c.extra}
            </>
          )}
        </p>
        <Actions />
      </div>
      <div className="toy">
        <img
          alt={
            v === 1
              ? t('Computadora sonriente con gorra azul', 'Smiling computer in a blue cap')
              : ''
          }
          src={'/img/' + model + '.webp'}
          fetchPriority="high"
        />
      </div>
      {v !== 1 && <Shortlist />}
    </div>
  )
}
export function Hero() {
  const { v, t } = useSite()
  return (
    <div className="hero" id="home">
      {v === 3 && (
        <div className="ticker" aria-hidden="true">
          <div>
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i}>
                {t('Economía', 'Economics')} <Asterisk /> Software <Asterisk />{' '}
                {t('IA aplicada', 'Applied AI')} <Asterisk /> Home Lab <Asterisk />
              </span>
            ))}
          </div>
        </div>
      )}
      <Header />
      <Intro />
      {v === 4 && (
        <div className="bar">
          <span>Mario OS</span>
          <span>{t('6 proyectos', '6 projects')}</span>
        </div>
      )}
      {v === 9 && (
        <div className="bar">
          <ScanLine /> <span>{t('Proyectos seleccionados', 'Selected projects')}</span>
          <a href="#projects" aria-label={t('Ver proyectos', 'View projects')}>
            <ChevronDown />
          </a>
        </div>
      )}
    </div>
  )
}
