import { Link } from 'react-router-dom'
import { PHONES, ADDRESS, HOURS, SOCIALS } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">STREFA WŁOSÓW</div>
          <p className="footer-desc">
            Salon fryzjerski w Brzostku. Strzyżenie, koloryzacja i stylizacja
            dla kobiet, mężczyzn i dzieci.
          </p>
        </div>
        <div className="footer-col">
          <h2 className="footer-col-title">Kontakt</h2>
          <span>{ADDRESS.street}</span>
          <span>{ADDRESS.postalCode} {ADDRESS.city}</span>
          <a href={`tel:${PHONES.aga.tel}`}>Aga · {PHONES.aga.display}</a>
          <a href={`tel:${PHONES.gosia.tel}`}>Gosia · {PHONES.gosia.display}</a>
          {SOCIALS.map(({ name, url }) => (
            <a href={url} target="_blank" rel="noreferrer" key={name}>{name}</a>
          ))}
        </div>
        <div className="footer-col">
          <h2 className="footer-col-title">Godziny</h2>
          {HOURS.map(({ short, hours }) => (
            <span key={short}>{short}: {hours}</span>
          ))}
        </div>
        <div className="footer-col">
          <h2 className="footer-col-title">Na stronie</h2>
          <Link to="/oferta">Oferta i cennik</Link>
          <Link to="/galeria/aga">Galeria Agi</Link>
          <Link to="/galeria/gosia">Galeria Gosi</Link>
          <Link to="/o-nas">O nas</Link>
          <Link to="/kontakt">Kontakt i dojazd</Link>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 Strefa Włosów Brzostek · Aga Olszówka i Małgorzata Borowska
      </div>
    </footer>
  )
}
