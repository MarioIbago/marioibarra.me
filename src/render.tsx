import { renderToString } from 'react-dom/server'
import { App } from './App'
import { linkedin, mail, posts, portfolio, shot } from './content'
import { paths, route, pathFor, baseURL } from './routes'

export { baseURL }
const es = (a: string) => a
const entries = [
  ...Object.keys(paths).map((page) => [page, '']),
  ...portfolio(es).map((p) => ['projects', p.id]),
  ...posts(es).map((p) => ['blog', p.slug]),
]
export const routes = entries.flatMap(([key, id]) =>
  ['es', 'en'].map((lang) => pathFor(key, lang, id)),
)
const escape = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
export function render(path: string, live: boolean) {
  const url = new URL(path, baseURL)
  const { page, lang, post, project, slug, title, description } = route(url)
  const canonical = url.href
  const alt = (lang: string) => baseURL + pathFor(page, lang, slug)
  const author = {
    '@type': 'Person',
    '@id': baseURL + '/#mario',
    name: lang === 'es' ? 'Mario Ibarra Gómez' : 'Mario Ibarra Gomez',
    alternateName: 'Mario Ibarra',
    url: baseURL + '/',
    email: mail,
    sameAs: [linkedin, 'https://github.com/MarioIbago'],
    knowsAbout: ['AI', 'EdTech', 'Software', 'Economics'],
  }
  const image = baseURL + (project ? shot(project) : '/social.jpg')
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      author,
      {
        '@type': 'WebSite',
        '@id': baseURL + '/#site',
        name: 'Mario Ibarra',
        url: baseURL + '/',
        inLanguage: ['es-MX', 'en'],
        publisher: { '@id': author['@id'] },
      },
      {
        '@type': post
          ? 'BlogPosting'
          : page === 'contact'
            ? 'ContactPage'
            : page === 'about'
              ? 'ProfilePage'
              : project
                ? 'WebPage'
                : page === 'blog'
                  ? 'Blog'
                  : page === 'projects'
                    ? 'CollectionPage'
                    : 'WebPage',
        name: title,
        headline: post?.title,
        datePublished: post?.published,
        dateModified: post?.published,
        timeRequired: post ? 'PT' + post.minutes + 'M' : undefined,
        url: canonical,
        description,
        inLanguage: lang === 'en' ? 'en' : 'es-MX',
        isPartOf: { '@id': baseURL + '/#site' },
        author: { '@id': author['@id'] },
        image,
        mainEntity:
          page === 'about'
            ? { '@id': author['@id'] }
            : project
              ? { '@type': 'CreativeWork', name: project.name, description: project.lead }
              : undefined,
      },
    ],
  }
  // Resolve the language before loading styles or hydration code. Each
  // localized document owns its canonical URL, hreflang and structured data.
  const earlyLanguage =
    lang === 'es'
      ? `<script>
  (() => {
    const u = new URL(location.href)
    const explicit = u.searchParams.get('lang')
    if (explicit || u.searchParams.has('page') || u.searchParams.has('post')) return
    let preference
    try { preference = localStorage.getItem('marioibarra.language') } catch {}
    if (preference ? preference === 'en' : /^en(-|$)/i.test(navigator.languages?.[0] || navigator.language)) {
      u.pathname = ${JSON.stringify(pathFor(page, 'en', slug))}
      location.replace(u.href)
    }
  })()
  </script>`
      : ''
  const head = `${earlyLanguage}<title>${escape(title)}</title>
    <meta name="author" content="${author.name}"/>
    <meta name="description" content="${escape(description)}"/>
    <meta name="robots" content="${live ? 'index,follow,max-image-preview:large' : 'noindex,nofollow'}"/>
    <link rel="canonical" href="${canonical}"/>
    <link rel="alternate" hreflang="es-MX" href="${alt('es')}"/>
    <link rel="alternate" hreflang="en" href="${alt('en')}"/>
    <link rel="alternate" hreflang="x-default" href="${alt('es')}"/>
    <meta property="og:type" content="${post ? 'article' : 'website'}"/>
    ${post ? '<meta property="article:published_time" content="' + post.published + '"/>' : ''}
    <meta property="og:image:alt" content="${escape(title)}"/>
    <meta property="og:title" content="${escape(title)}"/>
    <meta property="og:site_name" content="Mario Ibarra"/>
    <meta property="og:url" content="${canonical}"/>
    <meta property="og:description" content="${escape(description)}"/>
    <meta property="og:locale" content="${lang === 'es' ? 'es_MX' : 'en_US'}"/>
    <meta property="og:image" content="${image}"/>
    <meta name="twitter:card" content="summary_large_image"/>
    <meta name="twitter:image" content="${image}"/>
    <script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`
  return { html: renderToString(<App url={url} />), head, lang }
}
