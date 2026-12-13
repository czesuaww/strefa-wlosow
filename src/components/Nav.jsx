import { Link, NavLink, useLocation } from 'react-router-dom'

export default function Nav() {
  const { pathname } = useLocation()
  const galleryActive = pathname.startsWith('/galeria')

  return (
    <div className="nav-wrap">
      <nav className="nav">
        <Link to="/" className="nav-logo">STREFA WŁOSÓW</Link>
        <div className="nav-links">
          <NavLink to="/" end>Strona główna</NavLink>
          <NavLink to="/oferta">Oferta</NavLink>
          <NavLink to="/galeria/aga" className={galleryActive ? 'active' : ''}>Galeria</NavLink>
          <NavLink to="/o-nas">O nas</NavLink>
          <NavLink to="/kontakt">Kontakt</NavLink>
        </div>
      </nav>
    </div>
  )
}
