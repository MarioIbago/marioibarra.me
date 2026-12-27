import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { destination } from './language'
import { route, baseURL } from './routes'

const url = new URL(window.location.href)
const redirect = destination(url, navigator.languages?.[0] || navigator.language || 'es')
const target = document.getElementById('root')!

// Both languages are pre-rendered for direct navigation. Switch the browser's
// first visit in place so it does not fetch a second page and another set of assets.
if (redirect) {
  const next = new URL(redirect)
  const { lang, title, description } = route(next)
  const canonical = baseURL + next.pathname
  history.replaceState(history.state, '', next.href)
  document.documentElement.lang = lang
  document.title = title
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical)
  const fields: Record<string, string> = {
    description,
    'og:url': canonical,
    'og:title': title,
    'og:description': description,
    'og:locale': lang === 'en' ? 'en_US' : 'es_MX',
    'og:image:alt': title,
  }
  for (const [name, value] of Object.entries(fields)) {
    document
      .querySelector('meta[' + (name === 'description' ? 'name' : 'property') + '="' + name + '"]')
      ?.setAttribute('content', value)
  }
  const structured = document.querySelector('script[type="application/ld+json"]')
  if (structured?.textContent) {
    const data = JSON.parse(structured.textContent)
    const page = data['@graph'].at(-1)
    Object.assign(page, {
      url: canonical,
      name: title,
      description,
      inLanguage: lang === 'en' ? 'en' : 'es-MX',
    })
    if (page.headline) page.headline = route(next).post?.title
    if (page.mainEntity?.description) page.mainEntity.description = description
    structured.textContent = JSON.stringify(data)
  }
}
const app = <App url={new URL(location.href)} />
if (!redirect && target.hasChildNodes() && !url.search) hydrateRoot(target, app)
else createRoot(target).render(app)
