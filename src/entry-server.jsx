import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'

export { PAGES, SITE_URL, renderHead } from './seo'

const base = import.meta.env.BASE_URL

export function render(path) {
  return renderToString(
    <StrictMode>
      <StaticRouter basename={base} location={base + path.slice(1)}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
