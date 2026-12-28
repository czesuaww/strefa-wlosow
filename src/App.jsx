import { useEffect, useRef } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigationType } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import CallBar from './components/CallBar'
import Home from './pages/Home'
import Oferta from './pages/Oferta'
import Galeria from './pages/Galeria'
import ONas from './pages/ONas'
import Kontakt from './pages/Kontakt'
import NotFound from './pages/NotFound'
import { applyHead } from './seo'

export default function App() {
  const { pathname, state } = useLocation()
  const navigationType = useNavigationType()
  const main = useRef(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    applyHead(pathname)
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    if (state?.keepScroll) return
    // „Wstecz” (POP) zostawiamy przeglądarce — sama przywraca pozycję na stronie.
    if (navigationType !== 'POP') window.scrollTo(0, 0)
    // Czytnik ekranu zaczyna od nowej treści, a nie od klikniętego linku w menu.
    main.current.focus({ preventScroll: true })
  }, [pathname, state, navigationType])

  return (
    <>
      <a href="#tresc" className="skip-link">Przejdź do treści</a>
      <Nav />
      <main id="tresc" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/oferta" element={<Oferta />} />
          <Route path="/galeria" element={<Navigate to="/galeria/aga" replace />} />
          <Route path="/galeria/:stylistka" element={<Galeria />} />
          <Route path="/o-nas" element={<ONas />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CallBar />
    </>
  )
}
