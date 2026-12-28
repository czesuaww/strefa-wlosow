import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

const root = document.getElementById('root')
const base = import.meta.env.BASE_URL

// GitHub Pages podaje też /oferta.html, a ktoś może wpisać /oferta/ — sprowadzamy
// takie adresy do trasy, inaczej router pokazałby „Nie ma takiej strony”.
const raw = window.location.pathname.slice(base.length)
const clean = raw.replace(/(^|\/)index\.html$|\.html$|\/+$/g, '')
if (clean !== raw) {
  window.history.replaceState(null, '', base + clean + window.location.search + window.location.hash)
}
const path = `/${clean}`

const app = (
  <StrictMode>
    <BrowserRouter basename={base}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// data-path wpisuje scripts/prerender.mjs. Hydratujemy tylko HTML wygenerowany dla
// tego adresu — 404.html i tryb deweloperski renderują się od zera.
if (root.dataset.path === path) hydrateRoot(root, app)
else createRoot(root).render(app)
