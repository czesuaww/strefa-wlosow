import Footer from '../components/Footer'
import { OFFER, PHONES, ADDRESS } from '../data'

export default function Oferta() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">OFERTA I CENNIK</p>
        <h1>Nasze usługi</h1>
        <p className="lead" style={{ maxWidth: '58ch' }}>
          Przy koloryzacji, zabiegach i trwałej cena zależy od długości włosów
          w skali 1–4. Zadzwoń, a dobierzemy usługę do Twoich włosów.
        </p>
      </header>

      <section className="length-guide">
        <figure>
          <div className="length-guide-ring">
            <img
              src={`${import.meta.env.BASE_URL}dlugosc-wlosow.webp`}
              alt="Skala długości włosów — poziomy 1 do 4 zaznaczone na włosach modelki"
              width="720"
              height="915"
            />
          </div>
          <figcaption>
            Skala długości włosów <strong>1–4</strong> — od krótkich (1) po bardzo długie (4)
          </figcaption>
        </figure>
      </section>

      <section className="offer-grid">
        {OFFER.map((cat) => (
          <div className="card offer-card" key={cat.title}>
            <h2>{cat.title}</h2>
            <p className="desc">{cat.desc}</p>
            {cat.lengthItems && (
              <>
                <div className="length-table">
                  <div className="lt-row lt-row--head">
                    <span className="lt-head">Długość włosów</span>
                    {[1, 2, 3, 4].map((n) => (
                      <span className="lt-num" key={n}>{n}</span>
                    ))}
                  </div>
                  {cat.lengthItems.map(([name, prices]) => (
                    <div className="lt-row" key={name}>
                      <span className="lt-name">{name}</span>
                      {prices.map((p, i) => (
                        <span className="lt-price" key={i}>{p}</span>
                      ))}
                    </div>
                  ))}
                </div>
                <p className="length-legend">Ceny w zł · 1 — włosy krótkie, 4 — bardzo długie</p>
              </>
            )}
            {cat.items && (
              <div className="price-list" style={cat.lengthItems ? { marginTop: 20 } : undefined}>
                {cat.items.map(([name, price]) => (
                  <div className="price-row" key={name}>
                    <span>{name}</span>
                    <span className="leader" />
                    <span className="price">{price}</span>
                  </div>
                ))}
              </div>
            )}
            {cat.note && <p className="offer-note">{cat.note}</p>}
          </div>
        ))}
      </section>

      <section className="section" style={{ paddingBottom: 96 }}>
        <div className="offer-cta">
          <div>
            <h2>Umów wizytę telefonicznie</h2>
            <p>Albo po prostu wpadnij do salonu — {ADDRESS.short}.</p>
          </div>
          <div className="offer-cta-actions">
            <a href={`tel:${PHONES.aga.tel}`} className="pill pill--light">Aga · {PHONES.aga.display}</a>
            <a href={`tel:${PHONES.gosia.tel}`} className="pill pill--outline">Gosia · {PHONES.gosia.display}</a>
          </div>
        </div>
      </section>

      <Footer
        variant="short"
        links={[
          { to: '/', label: 'Strona główna' },
          { to: '/kontakt', label: 'Kontakt' },
        ]}
      />
    </>
  )
}
