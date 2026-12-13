import Footer from '../components/Footer'
import { PHONES, ADDRESS } from '../data'

const MAP_SRC =
  'https://maps.google.com/maps?q=11%20Listopada%2076%2C%2039-230%20Brzostek&z=16&output=embed'

export default function Kontakt() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">KONTAKT</p>
        <h1>Umów wizytę</h1>
        <p className="lead" style={{ maxWidth: '52ch' }}>
          Zadzwoń do wybranej stylistki albo po prostu wpadnij do salonu —
          jesteśmy w samym centrum Brzostku.
        </p>
      </header>

      <section className="contact-grid">
        <div className="contact-cards">
          <div className="contact-card">
            <div className="card-label">TELEFON</div>
            <div className="contact-phones">
              <a href={`tel:${PHONES.aga.tel}`} className="pill">
                <span>{PHONES.aga.name}</span>
                <span>{PHONES.aga.display}</span>
              </a>
              <a href={`tel:${PHONES.gosia.tel}`} className="pill">
                <span>{PHONES.gosia.name}</span>
                <span>{PHONES.gosia.display}</span>
              </a>
            </div>
            <p className="contact-note">Rezerwacja telefoniczna lub osobiście w salonie.</p>
          </div>

          <div className="contact-card">
            <div className="card-label">ADRES</div>
            <p className="contact-address">11-go Listopada 76<br />39-230 Brzostek</p>
            <p className="contact-hint">
              Parter budynku, w którym znajdują się Żabka i kebab Desperados.
              Parking przy salonie.
            </p>
          </div>

          <div className="contact-card">
            <div className="card-label">GODZINY OTWARCIA</div>
            <div className="hours-list">
              <div className="price-row">
                <span>Poniedziałek – piątek</span>
                <span className="leader" />
                <span className="price">8:00 – 18:00</span>
              </div>
              <div className="price-row">
                <span>Sobota</span>
                <span className="leader" />
                <span className="price">8:00 – 14:00</span>
              </div>
              <div className="price-row">
                <span>Niedziela</span>
                <span className="leader" />
                <span className="price" style={{ color: 'var(--muted-2)' }}>zamknięte</span>
              </div>
            </div>
          </div>

          <div className="contact-card">
            <div className="card-label">SOCIAL MEDIA</div>
            <div className="social-links">
              <a href="https://facebook.com" className="social-btn" target="_blank" rel="noreferrer">Facebook</a>
              <a href="https://instagram.com" className="social-btn" target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
        </div>

        <div className="map-frame">
          <iframe
            src={MAP_SRC}
            loading="lazy"
            title="Mapa dojazdu — Strefa Włosów Brzostek"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <Footer variant="mid" />
    </>
  )
}
