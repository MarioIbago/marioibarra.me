import { useEffect } from 'react'
import { Context } from './store'
import { route, pathFor } from './routes'
import { rememberLanguage } from './language'
import { Hero, Header } from './hero'
import { Sections, Footer } from './Sections'
import { PortfolioPage } from './pages/PortfolioPages'
import './base.css'
import './looks.css'
import './journal.css'
import './readers.css'
import './pages/pages.css'
import './projects.css'
import './motion.css'
import './theme.css'

export function App({ url }: { url: URL }) {
  const { t, c, lang, work, blog, page, project, post, title } = route(url)
  function href(target: string) {
    const [name, id] = target.split('/')
    if (name === 'project') return pathFor('projects', lang, id)
    if (name === 'post') return pathFor('blog', lang, id)
    return pathFor(name === '#home' ? 'home' : name, lang)
  }
  function changeLang() {
    const next = new URL(
      pathFor(page, lang === 'es' ? 'en' : 'es', project?.id || post?.slug),
      location.origin,
    )
    rememberLanguage(lang === 'es' ? 'en' : 'es')
    if (lang === 'en') next.searchParams.set('lang', 'es')
    next.hash = window.location.hash
    location.assign(next)
  }
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = title
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [lang, title])
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches || !('IntersectionObserver' in window)) return
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue
          target.classList.add('inView')
          seen.unobserve(target)
        }
      },
      { rootMargin: '0px 0px 5% 0px' },
    )
    const watch = (node: Element) => {
      if (node.getBoundingClientRect().top > innerHeight && !node.classList.contains('inView'))
        seen.observe(node)
    }
    const selector =
      '.showGrid .projectTile, main > section:not(.projects), .stats, .caseBody > section, .caseSteps, .caseBody > figure, .labPage > section, .mi-pipeline, .cq-flow, .caseBody > .pisa'
    document.querySelectorAll(selector).forEach(watch)
    return () => seen.disconnect()
  }, [page])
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
                  <span>← </span>
                  {t('Mario Ibarra Gómez', 'Mario Ibarra Gomez')}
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
