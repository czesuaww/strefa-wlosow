import Photo from '../components/Photo'
import Footer from '../components/Footer'
import { PHONES } from '../data'

export default function ONas() {
  return (
    <>
      <header className="about-hero">
        <div>
          <p className="eyebrow">O NAS</p>
          <h1>Strefa Włosów<br />w sercu Brzostku</h1>
          <p>
            Strefa Włosów to Twój sprawdzony salon fryzjerski w Brzostku. Zapraszamy
            na profesjonalne usługi fryzjerskie dla kobiet, mężczyzn i dzieci —
            specjalizujemy się w nowoczesnych koloryzacjach, precyzyjnym strzyżeniu
            oraz stylizacji włosów na każdą okazję.
          </p>
          <p>
            Znajdziesz nas na parterze budynku, w którym mieści się Żabka oraz kebab
            Desperados — w samym centrum Brzostku. Dbamy o wysoką jakość usług
            i przyjazną atmosferę.
          </p>
        </div>
        <div className="about-hero-img photo-frame">
          <Photo label="Wnętrze salonu" alt="Wnętrze salonu Strefa Włosów" />
        </div>
      </header>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="bio bio--img-left bio--single">
          <div className="bio-img photo-frame">
            <Photo label="Aga i Gosia — wspólne zdjęcie" alt="Aga Olszówka i Małgorzata Borowska" />
          </div>
          <div>
            <p className="eyebrow">WSPÓŁZAŁOŻYCIELKI</p>
            <h2>Aga i Gosia</h2>
            <p className="bio-subtitle">Aga Olszówka i Małgorzata Borowska</p>
            <p className="body">
              Strefę Włosów tworzymy razem — dwie stylistki z pasją, cierpliwością
              i dbałością o każdy detal. Specjalizujemy się w nowoczesnych koloryzacjach:
              blondach, refleksach, odświeżaniu koloru, a przy większych metamorfozach
              dekoloryzacji, która pozwala przejść z ciemnego koloru nawet do blondu.
            </p>
            <p className="body">
              Strzyżemy kobiety, mężczyzn i dzieci, pielęgnujemy i modelujemy — zawsze
              zaczynając od rozmowy o tym, jak żyjesz i ile czasu chcesz poświęcać
              fryzurze na co dzień.
            </p>
            <div className="bio-actions">
              <a href={`tel:${PHONES.aga.tel}`} className="pill">
                Umów się do Agi · {PHONES.aga.display}
              </a>
              <a href={`tel:${PHONES.gosia.tel}`} className="pill">
                Umów się do Gosi · {PHONES.gosia.display}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="values-grid">
          <div>
            <div className="value-title">Indywidualne podejście</div>
            <p>Każdą wizytę zaczynamy od konsultacji — fryzura ma pasować do Ciebie, nie odwrotnie.</p>
          </div>
          <div>
            <div className="value-title">Nowoczesne techniki</div>
            <p>Stale się szkolimy — balayage, dekoloryzacje i pielęgnacja na najlepszych produktach.</p>
          </div>
          <div>
            <div className="value-title">Przyjazna atmosfera</div>
            <p>Kawa na start, rozmowa i spokój — u nas po prostu odpoczniesz.</p>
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
