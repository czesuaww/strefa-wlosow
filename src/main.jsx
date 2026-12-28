import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

const root = document.getElementById('root')
const base = import.meta.env.BASE_URL
const path = `/${window.location.pathname.slice(base.length)}`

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
