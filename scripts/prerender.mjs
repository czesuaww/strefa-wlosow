// Zamienia build SPA w gotowy HTML dla każdej podstrony. Bez tego GitHub Pages
// zwraca dla /oferta, /o-nas itd. kod 404, a Google ich nie indeksuje.
import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const server = path.resolve('.prerender/entry-server.js')
const { PAGES, SITE_URL, render, renderHead } = await import(pathToFileURL(server))

// Funkcje zamiast stringów w replace(), żeby „$” w treści nie był traktowany specjalnie.
const replaceOnce = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`Brak ${pattern} w dist/index.html`)
  return html.replace(pattern, () => value)
}

let template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')

// Cały CSS to kilka kB po kompresji — w HTML-u nie blokuje renderowania osobnym żądaniem.
const [stylesheet, href] = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
const css = await fs.readFile(path.join(dist, 'assets', path.basename(href)), 'utf8')
template = template.replace(stylesheet, () => `<style>${css.trim()}</style>`)

const page = (route) => {
  let html = replaceOnce(template, /<!--app-head-->.*<!--\/app-head-->/s, renderHead(route))
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root" data-path="${route}">${render(route)}</div>`)
  return html
}

const write = async (file, content) => {
  const target = path.join(dist, file)
  await fs.mkdir(path.dirname(target), { recursive: true })
  await fs.writeFile(target, content)
}

// GitHub Pages podaje oferta.html pod adresem /oferta (kod 200, bez przekierowania).
const routes = Object.keys(PAGES)
for (const route of routes) {
  await write(route === '/' ? 'index.html' : `${route.slice(1)}.html`, page(route))
}
await write('404.html', page('/404'))

const gallery = `${SITE_URL}/galeria/aga`
await write(
  'galeria/index.html',
  `<!doctype html><html lang="pl"><head><meta charset="UTF-8"><title>Galeria</title><link rel="canonical" href="${gallery}"><meta http-equiv="refresh" content="0; url=aga"></head><body><a href="aga">Galeria</a></body></html>\n`,
)

const urls = routes.map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`).join('\n')
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

console.log(`Prerender: ${routes.length} podstron + 404.html + sitemap.xml`)
