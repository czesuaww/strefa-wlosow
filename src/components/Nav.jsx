import { Link, NavLink, useLocation } from 'react-router-dom'

export default function Nav() {
  const { pathname } = useLocation()
  const inGallery = pathname.startsWith('/galeria')

  return (
    <header className="nav-wrap">
      <nav className="nav" aria-label="Główna">
        <Link to="/" className="nav-logo">STREFA WŁOSÓW</Link>
        <div className="nav-links">
          <NavLink to="/" end>Strona główna</NavLink>
          <NavLink to="/oferta">Oferta</NavLink>
          {/* Link zamiast NavLink: zakładka ma być aktywna także na /galeria/gosia. */}
          <Link
            to="/galeria/aga"
            className={inGallery ? 'active' : undefined}
            aria-current={inGallery ? 'page' : undefined}
          >
            Galeria
          </Link>
          <NavLink to="/o-nas">O nas</NavLink>
          <NavLink to="/kontakt">Kontakt</NavLink>
        </div>
      </nav>
    </header>
  )
}
