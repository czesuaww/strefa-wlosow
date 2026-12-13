import { Link } from 'react-router-dom'
import Photo from '../components/Photo'
import Footer from '../components/Footer'
import { PHONES, REVIEWS, ADDRESS } from '../data'

export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow" style={{ marginBottom: 18 }}>SALON FRYZJERSKI · BRZOSTEK</p>
          <h1>Twoje włosy<br />w dobrych rękach</h1>
          <p className="hero-lead">
            Dwie stylistki, jeden salon w sercu Brzostku. Nowoczesne koloryzacje,
            precyzyjne strzyżenia i stylizacje na każdą okazję — dla kobiet,
            mężczyzn i dzieci.
          </p>
          <div className="hero-actions">
            <a href={`tel:${PHONES.aga.tel}`} className="pill">Umów wizytę — zadzwoń</a>
            <Link to="/oferta" className="link-underline">Zobacz cennik</Link>
          </div>
          <div className="hero-stats">
            <div>
              <div className="hero-stat-value">★ 5,0</div>
              <div className="hero-stat-label">Google · 52 opinie</div>
            </div>
            <div className="hero-stat-sep" />
            <div>
              <div className="hero-stat-value">★ 4,6</div>
              <div className="hero-stat-label">Google · 29 opinii</div>
            </div>
            <div className="hero-stat-sep" />
            <div>
              <div className="hero-stat-value">2</div>
              <div className="hero-stat-label">doświadczone stylistki</div>
            </div>
          </div>
        </div>
        <div className="hero-img photo-frame">
          <Photo label="Zdjęcie salonu lub fryzury" alt="Salon Strefa Włosów" />
        </div>
      </header>

      <section className="section" style={{ paddingTop: 24, paddingBottom: 88 }}>
        <div className="section-head">
          <h2>Czym się zajmujemy</h2>
          <Link to="/oferta">Pełna oferta →</Link>
        </div>
        <div className="services-grid">
          <Link to="/oferta" className="service-card">
            <div className="service-card-title">Strzyżenie</div>
            <p>Damskie, męskie i dziecięce — precyzyjne cięcia dopasowane do rysów twarzy i stylu życia.</p>
          </Link>
          <Link to="/oferta" className="service-card">
            <div className="service-card-title">Koloryzacja</div>
            <p>Odrosty, refleksy, balayage i dekoloryzacja — nawet przejście z ciemnego koloru do blondu.</p>
          </Link>
          <Link to="/oferta" className="service-card">
            <div className="service-card-title">Stylizacja</div>
            <p>Modelowanie, fale i upięcia okolicznościowe — fryzury na co dzień i na wielkie wyjścia.</p>
          </Link>
        </div>
      </section>

      <section className="dark">
        <div className="meet">
          <div className="meet-photos">
            <div className="meet-photo meet-photo--offset photo-frame">
              <Photo label="Aga — portret" alt="Aga Olszówka" />
            </div>
            <div className="meet-photo photo-frame">
              <Photo label="Gosia — portret" alt="Małgorzata Borowska" />
            </div>
          </div>
          <div>
            <p className="eyebrow eyebrow--light" style={{ marginBottom: 16 }}>POZNAJ NAS</p>
            <h2>Dwie stylistki,<br />jedna pasja</h2>
            <p>
              <strong>Aga Olszówka</strong> — założycielka Strefy Włosów, mistrzyni
              koloryzacji i pracy z blondami. Cierpliwa, dokładna i dbająca o każdy detal.
            </p>
            <p>
              <strong>Małgorzata Borowska</strong> — przez lata prowadziła własny salon
              fryzur, dziś tworzy metamorfozy w Brzostku. Specjalistka od koloryzacji
              i dekoloryzacji.
            </p>
            <Link to="/o-nas" className="link-accent">Poznaj nas bliżej →</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 88, paddingBottom: 88 }}>
        <div className="reviews-head">
          <p className="eyebrow">OPINIE Z GOOGLE</p>
          <h2>Co mówią nasze klientki</h2>
          <div className="review-chips">
            <span className="review-chip"><span className="stars">★★★★★</span> 5,0 · Strefa Włosów · 52 opinie</span>
            <span className="review-chip"><span className="stars">★★★★★</span> 4,6 · MB Salon Fryzur · 29 opinii</span>
          </div>
        </div>
        <div className="reviews-grid">
          {REVIEWS.map((r) => (
            <figure className="review-card" key={r.name}>
              <div className="stars">★★★★★</div>
              <blockquote>{r.text}</blockquote>
              <figcaption>
                <span className="name">{r.name}</span>
                <span className="meta">{r.meta}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 96 }}>
        <div className="cta-card">
          <div>
            <h2>Zapraszamy do Strefy Włosów</h2>
            <p>
              {ADDRESS.full} — parter budynku, w którym znajdziesz też Żabkę i kebab
              Desperados. Pn–pt 8:00–18:00, sob 8:00–14:00.
            </p>
          </div>
          <div className="cta-card-actions">
            <a href={`tel:${PHONES.aga.tel}`} className="pill">Aga · {PHONES.aga.display}</a>
            <a href={`tel:${PHONES.gosia.tel}`} className="pill">Gosia · {PHONES.gosia.display}</a>
            <Link to="/kontakt" style={{ fontSize: 15, marginTop: 4 }}>Dojazd i mapa →</Link>
          </div>
        </div>
      </section>

      <Footer variant="full" />
    </>
  )
}
