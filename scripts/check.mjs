import { runInNewContext } from 'node:vm'
import { gzipSync } from 'node:zlib'
import { readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
const read = (name) => readFileSync('dist/' + name, 'utf8')
const paths = Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), (m) => new URL(m[1]))
assert.equal(paths.length, 30)
const live = read('robots.txt').includes('Allow: /')
const titles = new Set()
for (const url of paths) {
  const page = read(url.pathname + 'index.html')
  const firstVisit = page.match(/<script>([\s\S]*?)<\/script>/)?.[1]
  if (!url.pathname.startsWith('/en/')) {
    assert.ok(firstVisit)
    const englishURL = page.match(/hreflang="en" href="([^"]+)"/)[1]
    const resolveFirstVisit = (language, preference, query = '') => {
      let target
      runInNewContext(firstVisit, {
        URL,
        location: { href: url.href + query + '#section', replace: (href) => (target = href) },
        navigator: { languages: [language] },
        localStorage: { getItem: () => preference },
      })
      return target
    }
    assert.equal(resolveFirstVisit('en-US', null), englishURL + '#section')
    assert.equal(resolveFirstVisit('es-MX', 'en'), englishURL + '#section')
    assert.equal(resolveFirstVisit('es-MX', null), undefined)
    assert.equal(resolveFirstVisit('en', 'es'), undefined)
    assert.equal(resolveFirstVisit('en', null, '?lang=es'), undefined)
  } else assert.equal(firstVisit, undefined)

  assert.equal(
    url.origin,
    new URL(process.env.VITE_SITE_ORIGIN || 'https://www.marioibarra.me').origin,
  )
  for (const [svg] of page.matchAll(/<svg [^>]*role="img"[^>]*>/g)) {
    assert.match(
      svg,
      /aria-(?:hidden="true"|label(?:ledby)?="[^"]+")/,
      'Unlabeled icon on ' + url.pathname,
    )
  }
  assert.doesNotMatch(
    page,
    /larp(?:er|ing)|UDEM|Universidad de Monterrey|buscar-apuntes|Blog y código|Blog &amp; code/i,
  )
  const full = url.pathname.startsWith('/en/') ? 'Mario Ibarra Gomez' : 'Mario Ibarra Gómez'
  assert.ok(page.includes('name="author" content="' + full + '"'))
  const body = page.split('<body>')[1]
  assert.equal(body.split(full).length - 1, url.pathname.endsWith('/blog/ai-harness/') ? 2 : 1)
  assert.ok(page.includes('class="themeSwitch"'))
  assert.ok(body.includes('src="/m.webp"'))
  const themeInit = page.match(/<script id="theme-init">([\s\S]*?)<\/script>/)?.[1]
  assert.ok(themeInit)
  for (const [system, stored, expected] of [
    [false, null, 'light'],
    [true, null, 'dark'],
    [false, 'dark', 'dark'],
    [true, 'light', 'light'],
  ]) {
    const dataset = {}
    runInNewContext(themeInit, {
      document: { documentElement: { dataset }, querySelector: () => ({}) },
      localStorage: { getItem: () => stored },
      matchMedia: () => ({ matches: system }),
    })
    assert.equal(dataset.theme, expected)
  }
  const title = page.match(/<title>(.*?)<\/title>/)?.[1]
  assert.ok(title && !titles.has(title + url.pathname.startsWith('/en/')), url.href)
  titles.add(title + url.pathname.startsWith('/en/'))
  assert.equal((page.match(/<h1\b/g) || []).length, 1, url.href)
  assert.ok(page.includes('rel="canonical" href="' + url.href + '"'), url.href)
  for (const match of page.matchAll(/<link rel="alternate" hreflang="[^"]+" href="([^"]+)"/g))
    assert.ok(paths.some((u) => u.href === match[1]))
  assert.equal(page.includes('content="noindex,nofollow"'), !live)
  assert.ok(page.includes('rel="alternate" hreflang="en"'))
  assert.doesNotMatch(page, /class="dock"|[?&]compare=|[?&]view=clean|[?&]v=\d/)
  assert.ok(page.includes('https://mx.linkedin.com/in/marioibarrag'))
  assert.ok(!page.includes(' download=') && !page.includes('/code/'))
  assert.ok(
    JSON.parse(page.match(/type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'].length ===
      3,
  )
  for (const [, choices] of page.matchAll(/srcSet="([^"]+)"/gi)) {
    for (const choice of choices.split(','))
      assert.ok(existsSync('dist' + choice.trim().split(' ')[0]), choice)
  }
  for (const [, raw] of page.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const path = new URL(raw, url).pathname
    assert.ok(
      existsSync('dist' + path + (path.endsWith('/') ? 'index.html' : '')),
      raw + ' on ' + url.href,
    )
  }
}
assert.ok(!existsSync('dist/billqo') && !existsSync('dist/code'))
assert.ok(!read('proyectos/question/index.html').includes('Visitar Question'))
assert.equal((read('blog/ai-harness/index.html').match(/arxiv.org\/abs/g) || []).length, 3)
assert.ok(read('proyectos/jarnes/index.html').includes('https://www.jarnes.mx/'))
assert.ok(read('proyectos/cuantly/index.html').includes('PISA 2025'))
assert.ok(read('proyectos/paper/index.html').includes('https://github.com/MarioIbago/PaperMaxing'))
assert.ok(read('index.html').includes('+120') && read('index.html').includes('+20k'))
assert.ok(read('index.html').includes('logoloop'))
assert.ok(!existsSync('dist/mi.svg'))
assert.ok(read('servicios/index.html').includes('Orquestador de IA'))
assert.ok(!read('lab/index.html').includes('accounting'))
assert.doesNotMatch(read('proyectos/billqo/index.html'), /datos (de ejemplo|ficticios)/i)
assert.ok(read('index.html').includes('class="jarnesLink" href="https://www.jarnes.mx/"'))
assert.ok(read('proyectos/billqo/index.html').includes('Subir ticket'))
assert.ok(read('sobre-mi/index.html').includes('matemáticas discretas'))
assert.ok(read('contacto/index.html').includes('https://mx.linkedin.com/in/marioibarrag'))
assert.ok(!existsSync('dist/looks'))
assert.doesNotMatch(read('index.html'), /\+10k|\+39k/i)
for (const [path, strings] of Object.entries({
  lab: ['Cloudflare Tunnel', 'Evaluación preliminar'],
  servicios: ['seis cifras'],
  'proyectos/jarnes': ['AI literacy'],
  'proyectos/billqo': ['drive.file', '$39,320', 'accounting accDark'],
  'proyectos/medical': ['similitud coseno'],
  'proyectos/question': ['IA local'],
  'sobre-mi': ['18 años'],
  'proyectos/competition': ['50</strong> estudiantes', 'LockDown Browser'],
}))
  for (const value of strings)
    assert.ok(read(path + '/index.html').includes(value), path + ' missing ' + value)
assert.ok(!read('index.html').includes('src="/media/'))
for (const id of ['cuantly', 'competition']) {
  const gif = readFileSync('dist/media/' + id + '.gif')
  assert.equal(gif.subarray(0, 3).toString(), 'GIF')
  assert.ok(gif.byteLength < 650000)
}
const movie = readFileSync('dist/media/cuantly.mp4')
assert.equal(movie.subarray(4, 8).toString(), 'ftyp')
assert.ok(movie.indexOf('moov') < movie.indexOf('mdat'))
const budget = { js: 140000, css: 24000 }
for (const [type, max] of Object.entries(budget)) {
  const size = readdirSync('dist/assets')
    .filter((x) => x.endsWith('.' + type))
    .reduce((sum, name) => sum + gzipSync(readFileSync('dist/assets/' + name)).length, 0)
  console.log(type, size, 'gzip bytes')
  assert.ok(size < max, type + ' exceeded gzip budget')
}
const marks = [
  'cuantly.png',
  'billqo.svg',
  'jarnes.svg',
  'competition.webp',
  'question.webp',
  'medical.webp',
  'paper.svg',
]
for (const [root, grid] of [
  ['', 'proyectos/'],
  ['en/', 'en/projects/'],
]) {
  const home = read(root + 'index.html'),
    list = read(grid + 'index.html')
  assert.ok(home.includes('class="showGrid"') && list.includes('class="showGrid"'))
  assert.ok(read(grid + 'competition/index.html').includes('https://competition.cuantly.com/'))
  assert.ok(read(grid + 'cuantly/index.html').includes('src="/media/cuantly.mp4"'))
  assert.ok(read(grid + 'cuantly/index.html').includes('preload="none"'))
  const product = read(grid + 'cuantly/index.html')
  assert.match(product, /controlslist="nodownload"/i)
  assert.ok(product.includes('class="cq-flow"') && !product.includes('class="mi-pipeline"'))
  const article = read(root + 'blog/ai-harness/index.html')
  assert.ok(article.includes('class="invoiceDemo"'))
  assert.ok(
    article.includes('"datePublished":"2026-12-26"') && article.includes('"timeRequired":"PT2M"'),
  )
  assert.ok(article.includes('dateTime="2026-12-26"') || article.includes('datetime="2026-12-26"'))
  for (const icon of marks) {
    const id = icon.split('.')[0]
    const detail = read(grid + id + '/index.html')
    for (const html of [home, list, detail])
      assert.ok(html.includes('src="/marks/' + icon + '"'), icon)
    assert.ok(list.includes('href="/' + grid + id + '/"'))
    for (const shot of [1, 2, 3]) assert.ok(existsSync('dist/work/' + id + '-' + shot + '.webp'))
  }
  assert.equal((read(root + 'blog/index.html').match(/class="journalFeature"/g) || []).length, 1)
}
console.log(
  'Verified ' +
    paths.length +
    ' routes, internal links, structured data, privacy, blog, seven logos, 21 screenshots and LinkedIn. Mode ' +
    (live ? 'live' : 'preview') +
    '.',
)
