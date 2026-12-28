import Photo from '../components/Photo'
import CallButtons from '../components/CallButtons'

const VALUES = [
  {
    title: 'Indywidualne podejście',
    text: 'Każdą wizytę zaczynamy od konsultacji — fryzura ma pasować do Ciebie, nie odwrotnie.',
  },
  {
    title: 'Nowoczesne techniki',
    text: 'Stale się szkolimy — balayage, dekoloryzacje i pielęgnacja na najlepszych produktach.',
  },
  {
    title: 'Przyjazna atmosfera',
    text: 'Kawa na start, rozmowa i spokój — u nas po prostu odpoczniesz.',
  },
]

// Kolejność ustalona z salonem: najpierw miejsce, na dole obie współzałożycielki razem.
export default function ONas() {
  return (
    <>
      <div className="about-hero">
        <div className="about-text">
          <p className="eyebrow">O nas</p>
          <h1>Strefa Włosów w&nbsp;Brzostku</h1>
          <p>
            To Twój sprawdzony salon fryzjerski. Zapraszamy kobiety, mężczyzn
            i&nbsp;dzieci&nbsp;— specjalizujemy się w&nbsp;nowoczesnych koloryzacjach,
            precyzyjnym strzyżeniu oraz stylizacji włosów na każdą okazję.
          </p>
          <p>
            Znajdziesz nas przy drodze na Pilzno, na parterze budynku, w&nbsp;którym są
            Żabka i&nbsp;Kebab Desperado. Parking jest przy salonie.
          </p>
        </div>
        <div className="about-hero-img photo-frame">
          <Photo monogram="SW" alt="Wnętrze salonu Strefa Włosów" priority />
        </div>
      </div>

      <section className="dark" aria-label="Jak pracujemy">
        <div className="values-grid">
          {VALUES.map(({ title, text }) => (
            <div key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section founders">
        <div className="founders-img photo-frame">
          <Photo monogram="A&G" alt="Aga Olszówka i Małgorzata Borowska" />
        </div>
        <div>
          <p className="eyebrow">Współzałożycielki</p>
          <h2>Aga i Gosia</h2>
          <p className="founders-names">Aga Olszówka i Małgorzata Borowska</p>
          <p>
            Strefę Włosów tworzymy razem — dwie stylistki z pasją, cierpliwością
            i dbałością o każdy detal. Specjalizujemy się w nowoczesnych koloryzacjach:
            blondach, refleksach, odświeżaniu koloru, a przy większych metamorfozach
            dekoloryzacji, która pozwala przejść z ciemnego koloru nawet do blondu.
          </p>
          <p>
            Strzyżemy kobiety, mężczyzn i dzieci, pielęgnujemy i modelujemy — zawsze
            zaczynając od rozmowy o tym, jak żyjesz i ile czasu chcesz poświęcać
            fryzurze na co dzień.
          </p>
          <CallButtons />
        </div>
      </section>
    </>
  )
}
