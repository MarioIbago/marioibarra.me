import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Context, type Panel } from './store'
import { portfolio, copy, posts, designs, type Translate } from './content'
import { Hero } from './hero'
import { Sections } from './Sections'
import { Dock, Overlay } from './Panels'
import './base.css'
import './looks.css'
import './overlays.css'

const url = new URL(window.location.href)
const initial = Number(url.searchParams.get('v'))
const bare = url.searchParams.get('view') === 'clean'
function favorites(): number[] {
  try {
    const list = JSON.parse(localStorage.getItem('mi-favorites') || '[]')
    if (Array.isArray(list)) return list.filter((v) => Number.isInteger(v) && v >= 1 && v <= 10)
  } catch {}
  return []
}
function App() {
  const [v, setV] = useState(designs[initial - 1] ? initial : 1)
  const [lang, setLang] = useState(url.searchParams.get('lang') === 'en' ? 'en' : 'es')
  const [fav, setFav] = useState(favorites)
  const [panel, setPanel] = useState<Panel>(() =>
    url.searchParams.has('compare')
      ? 'designs'
      : (posts((es, en) => (lang === 'es' ? es : en)).find(
          (p) => p.slug === url.searchParams.get('post'),
        ) ?? null),
  )
  function show(next: Panel) {
    const current = new URL(window.location.href)
    current.searchParams.delete('post')
    current.searchParams.delete('compare')
    if (next === 'designs') current.searchParams.set('compare', '1')
    if (next && typeof next === 'object' && 'slug' in next)
      current.searchParams.set('post', next.slug)
    history.replaceState(null, '', current)
    setPanel(next)
  }
  const t: Translate = (es, en) => (lang === 'es' ? es : en)
  const c = copy(t),
    blog = posts(t),
    work = portfolio(t)
  function select(next: number) {
    show(null)
    setV(next)
    const current = new URL(window.location.href)
    current.searchParams.set('v', String(next))
    current.searchParams.delete('compare')
    current.hash = ''
    history.replaceState(null, '', current)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  function like(id: number) {
    const next = fav.includes(id) ? fav.filter((i) => i !== id) : [...fav, id]
    setFav(next)
    try {
      localStorage.setItem('mi-favorites', JSON.stringify(next))
    } catch {}
  }
  function changeLang() {
    const current = new URL(window.location.href),
      l = lang === 'es' ? 'en' : 'es'
    current.searchParams.set('lang', l)
    history.replaceState(null, '', current)
    setLang(l)
  }
  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      'Mario Ibarra · ' + t('Software e IA', 'Software & AI') + ' — ' + designs[v - 1]
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', getComputedStyle(document.querySelector('.site')!).backgroundColor)
  }, [lang, v])
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (!bare && !panel && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.key === 'ArrowRight') select((v % 10) + 1)
        if (e.key === 'ArrowLeft') select(v === 1 ? 10 : v - 1)
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [panel, v])
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return (
    <Context.Provider value={{ t, lang, v, work, c, blog, changeLang, show, select, fav, like }}>
      <div className={'site v' + v}>
        <div key={v}>
          <Hero />
          <Sections />
        </div>
        {!bare && <Dock />}
        {panel && <Overlay panel={panel} />}
      </div>
    </Context.Provider>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
