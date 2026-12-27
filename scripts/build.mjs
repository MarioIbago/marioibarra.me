import { build } from 'vite'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { join } from 'node:path'
const live =
  process.argv.includes('--public') ||
  (process.env.VERCEL_ENV === 'production' && !process.argv.includes('--preview'))
await build()
await build({ build: { ssr: 'src/render.tsx', outDir: '.ssr', emptyOutDir: true } })
const { routes, render } = await import('../.ssr/render.js')
const template = await readFile('dist/index.html', 'utf8')
for (const path of routes) {
  const { head, html, lang } = render(path, live)
  const page = template
    .replace(/<html lang="es">/, `<html lang="${lang}" data-mode="${live ? 'live' : 'studio'}">`)
    .replace(/<meta\s+name="description"[\s\S]*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>')
  const dir = join('dist', path)
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'index.html'), page)
}
const root = 'https://marioibarra.me'
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    routes.map((path) => '<url><loc>' + root + path + '</loc></url>').join('\n') +
    '\n</urlset>',
)
await writeFile(
  'dist/robots.txt',
  live
    ? 'User-agent: *\nAllow: /\nSitemap: ' + root + '/sitemap.xml\n'
    : 'User-agent: *\nDisallow: /\n',
)
await rm('.ssr', { recursive: true, force: true })
console.log(routes.length, 'static pages prepared', live ? 'live' : 'studio')
