import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
const read = (name) => readFileSync('dist/' + name, 'utf8')
const paths = Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), (m) => new URL(m[1]))
assert.equal(paths.length, 28)
const live = read('robots.txt').includes('Allow: /')
const titles = new Set()
for (const url of paths) {
  const page = read(url.pathname + 'index.html')
  assert.doesNotMatch(
    page,
    /larp(?:er|ing)|UDEM|Universidad de Monterrey|buscar-apuntes|Blog y código|Blog &amp; code/i,
  )
  assert.ok(page.includes('name="author" content="Mario Ibarra Gómez"'))
  assert.ok(!page.split('<body>')[1].includes('Mario Ibarra Gómez'))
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
assert.ok(read('index.html').includes('+120') && read('index.html').includes('+10k'))
assert.ok(read('index.html').includes('logoloop'))
assert.ok(!existsSync('dist/mi.svg'))
assert.ok(read('servicios/index.html').includes('Orquestador de IA'))
assert.ok(!read('lab/index.html').includes('accounting'))
assert.ok(read('proyectos/billqo/index.html').includes('Datos de ejemplo'))
assert.ok(read('sobre-mi/index.html').includes('matemáticas discretas'))
assert.ok(read('contacto/index.html').includes('https://mx.linkedin.com/in/marioibarrag'))
assert.ok(!existsSync('dist/looks'))
const marks = [
  'cuantly.png',
  'billqo.svg',
  'jarnes.svg',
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
    ' routes, internal links, structured data, privacy, blog, six logos, 18 screenshots and LinkedIn. Mode ' +
    (live ? 'live' : 'preview') +
    '.',
)
