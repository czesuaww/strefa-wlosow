import { Link } from 'react-router-dom'
import { PHONES, ADDRESS } from '../data'

// variant: 'full' (strona główna) | 'mid' (kontakt) | 'short' (pozostałe)
export default function Footer({ variant = 'short', links }) {
  return (
    <footer className="footer">
      {variant === 'full' && (
        <div className="footer-grid">
          <div>
            <div className="footer-brand">STREFA WŁOSÓW</div>
            <p className="footer-desc">
              Salon fryzjerski w Brzostku. Koloryzacja, strzyżenie i stylizacja —
              dla kobiet, mężczyzn i dzieci.
            </p>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">KONTAKT</div>
            <span>{ADDRESS.short}</span>
            <a href={`tel:${PHONES.aga.tel}`}>Aga · {PHONES.aga.display}</a>
            <a href={`tel:${PHONES.gosia.tel}`}>Gosia · {PHONES.gosia.display}</a>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">GODZINY</div>
            <span>Pn–pt: 8:00–18:00</span>
            <span>Sobota: 8:00–14:00</span>
            <span>Niedziela: zamknięte</span>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">ZNAJDŹ NAS</div>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <Link to="/kontakt">Mapa dojazdu</Link>
          </div>
        </div>
      )}
      {variant === 'mid' && (
        <div className="footer-mid">
          <div>
            <div className="footer-brand" style={{ marginBottom: 10 }}>STREFA WŁOSÓW</div>
            <p className="footer-desc" style={{ maxWidth: 'none' }}>{ADDRESS.full}</p>
          </div>
          <div className="footer-mid-links">
            <Link to="/">Strona główna</Link>
            <Link to="/oferta">Oferta</Link>
            <Link to="/o-nas">O nas</Link>
          </div>
        </div>
      )}
      <div className="footer-bottom">
        © 2026 Strefa Włosów Brzostek
        {variant === 'short' && links ? (
          <>
            {links.map(({ to, label }) => (
              <span key={to}> · <Link to={to}>{label}</Link></span>
            ))}
          </>
        ) : (
          <> · Aga Olszówka &amp; Małgorzata Borowska</>
        )}
      </div>
    </footer>
  )
}
