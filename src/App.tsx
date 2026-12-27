import { useEffect, useState } from 'react'
import { Context, type Panel } from './store'
import { designs } from './content'
import { route, pathFor } from './routes'
import { Hero, Header } from './hero'
import { Sections, Footer } from './Sections'
import { PortfolioPage } from './pages/PortfolioPages'
import { Dock, Overlay } from './Panels'
import './base.css'
import './looks.css'
import './journal.css'
import './overlays.css'
import './pages/pages.css'

const favoriteKey = 'mi-favorites-bit-canvas'
function favorites(): number[] {
  try {
    const list = JSON.parse(localStorage.getItem(favoriteKey) || '[]')
    if (Array.isArray(list)) return list.filter((v) => Number.isInteger(v) && v >= 1 && v <= 10)
  } catch {}
  return []
}
export function App({ url, production = false }: { url: URL; production?: boolean }) {
  const { t, c, lang, work, blog, page, project, post, title } = route(url)
  const initial = Number(url.searchParams.get('v'))
  const v = !production && designs[initial - 1] ? initial : 1
  const bare = production || url.searchParams.get('view') === 'clean'
  const journal = page === 'blog'
  const [fav, setFav] = useState<number[]>([])
  useEffect(() => setFav(favorites()), [])
  const [panel, setPanel] = useState<Panel>(() =>
    !bare && url.searchParams.has('compare') ? 'designs' : null,
  )
  function href(target: string) {
    const [name, id] = target.split('/')
    const nextPage =
      name === 'project' ? 'projects' : name === 'post' ? 'blog' : name === '#home' ? 'home' : name
    const pathname = pathFor(nextPage, lang, name === 'project' || name === 'post' ? id : undefined)
    const q = new URLSearchParams()
    if (!production && (v !== 1 || url.searchParams.has('v'))) q.set('v', String(v))
    if (bare && !production) q.set('view', 'clean')
    if (name === 'blog' && id) q.set('topic', id)
    return pathname + (q.size ? '?' + q : '')
  }
  function show(next: Panel) {
    const current = new URL(location.href)
    current.searchParams.delete('compare')
    if (next === 'designs') current.searchParams.set('compare', '1')
    history.replaceState(null, '', current)
    setPanel(next)
  }
  function select(next: number, isBlog = journal) {
    const current = new URL(href(isBlog ? 'blog' : 'home'), location.origin)
    current.searchParams.set('v', String(next))
    window.location.assign(current)
  }
  function like(id: number) {
    const next = fav.includes(id) ? fav.filter((i) => i !== id) : [...fav, id]
    setFav(next)
    try {
      localStorage.setItem(favoriteKey, JSON.stringify(next))
    } catch {}
  }
  function changeLang() {
    const current = new URL(location.href)
    current.pathname = pathFor(page, lang === 'es' ? 'en' : 'es', project?.id || post?.slug)
    ;['page', 'lang', 'post'].forEach((k) => current.searchParams.delete(k))
    location.assign(current)
  }
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = title + (bare ? '' : ' — ' + designs[v - 1])
    const key = (e: KeyboardEvent) => {
      if (
        !bare &&
        !panel &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !['INPUT', 'TEXTAREA', 'PRE', 'BUTTON', 'SELECT'].includes(
          document.activeElement?.tagName || '',
        )
      ) {
        if (e.key === 'ArrowRight') select((v % 10) + 1)
        if (e.key === 'ArrowLeft') select(v === 1 ? 10 : v - 1)
      }
    }
    if (!project && !post) window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [panel])
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return (
    <Context.Provider
      value={{
        t,
        lang,
        v,
        journal,
        page,
        href,
        work,
        c,
        blog,
        changeLang,
        show,
        select,
        fav,
        like,
      }}
    >
      <div className={'site v' + v + (journal ? ' journal' : '')}>
        <div>
          {page === 'home' ? (
            <>
              <Hero />
              <Sections />
            </>
          ) : (
            <>
              <Header />
              <main className="wrap journalPage portfolio">
                <PortfolioPage project={project} post={post} />
                {page !== 'contact' ? (
                  <Footer />
                ) : (
                  <div className="end">
                    <a href={href('home')}>
                      <span>← </span>Mario Ibarra
                    </a>
                    <a href={href('projects')}>{c.projects} →</a>
                  </div>
                )}
              </main>
            </>
          )}
        </div>
        {!bare && <Dock />}
        {panel && <Overlay panel={panel} />}
      </div>
    </Context.Provider>
  )
}
