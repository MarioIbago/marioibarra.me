import { useEffect } from 'react'
import { Context } from './store'
import { route, pathFor } from './routes'
import { Hero, Header } from './hero'
import { Sections, Footer } from './Sections'
import { PortfolioPage } from './pages/PortfolioPages'
import './base.css'
import './looks.css'
import './journal.css'
import './readers.css'
import './pages/pages.css'
import './projects.css'

export function App({ url }: { url: URL }) {
  const { t, c, lang, work, blog, page, project, post, title } = route(url)
  function href(target: string) {
    const [name, id] = target.split('/')
    if (name === 'project') return pathFor('projects', lang, id)
    if (name === 'post') return pathFor('blog', lang, id)
    if (name === 'blog' && id) return pathFor('blog', lang) + '?topic=' + encodeURIComponent(id)
    return pathFor(name === '#home' ? 'home' : name, lang)
  }
  function changeLang() {
    const next = new URL(
      pathFor(page, lang === 'es' ? 'en' : 'es', project?.id || post?.slug),
      location.origin,
    )
    const topic = new URL(location.href).searchParams.get('topic')
    if (topic && page === 'blog' && !post) next.searchParams.set('topic', topic)
    next.hash = window.location.hash
    location.assign(next)
  }
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = title
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [lang, title])
  return (
    <Context.Provider value={{ t, lang, page, href, work, c, blog, changeLang }}>
      <div className={page === 'blog' ? 'site journal' : 'site'}>
        <Header />
        {page === 'home' ? (
          <>
            <Hero />
            <Sections />
          </>
        ) : (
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
        )}
      </div>
    </Context.Provider>
  )
}
