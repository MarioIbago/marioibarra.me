import assert from 'node:assert/strict'
import { readFileSync,existsSync } from 'node:fs'
const read = name=>readFileSync('dist/'+name,'utf8')
const paths=Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g),m=>new URL(m[1]))
assert.equal(paths.length,38)
const live=read('robots.txt').includes('Allow: /')
const titles=new Set()
for(const url of paths){
  const page=read(url.pathname+'index.html')
  const title=page.match(/<title>(.*?)<\/title>/)?.[1]
  assert.ok(title&&!titles.has(title+url.pathname.startsWith('/en/')),url.href)
  titles.add(title+url.pathname.startsWith('/en/'))
  assert.equal((page.match(/<h1\b/g)||[]).length,1,url.href)
  assert.ok(page.includes('rel="canonical" href="'+url.href+'"'),url.href)
  for(const match of page.matchAll(/<link rel="alternate" hreflang="[^"]+" href="([^"]+)"/g))assert.ok(paths.some(u=>u.href===match[1]))
  assert.equal(page.includes('content="noindex,nofollow"'),!live)
  assert.ok(page.includes('rel="alternate" hreflang="en"'))
  assert.equal(page.includes('class="dock"'),!live)
  assert.ok(!page.includes(' download=')&&!page.includes('/code/'))
  assert.ok(JSON.parse(page.match(/type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'].length===3)
  for(const [,raw] of page.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
    const path=new URL(raw,url).pathname
    assert.ok(existsSync('dist'+path+(path.endsWith('/')?'index.html':'')),raw+' on '+url.href)
  }
}
assert.ok(!existsSync('dist/billqo')&&!existsSync('dist/code'))
assert.ok(!read('proyectos/question/index.html').includes('Visitar Question'))
assert.ok(read('blog/buscar-apuntes/index.html').includes('import re'))
assert.ok(read('servicios/index.html').includes('Orquestador de IA'))
assert.ok(read('lab/index.html').includes('Datos de ejemplo'))
assert.ok(read('sobre-mi/index.html').includes('matemáticas discretas'))
assert.ok(read('contacto/index.html').includes('https://www.linkedin.com/in/marioibarrag/'))
for(const l of ['d','m','bd','bm'])for(let i=1;i<=10;i++)assert.ok(existsSync('dist/looks/'+l+i+'.webp'))
console.log('Verified '+paths.length+' routes, internal links, structured data, privacy, blog, 40 thumbnails. Mode '+(live?'live':'studio')+'.')
