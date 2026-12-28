import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Photo from '../components/Photo'
import CallButtons from '../components/CallButtons'
import Cta from '../components/Cta'
import { ADDRESS, RATINGS, REVIEWS } from '../data'

const SERVICES = [
  {
    title: 'Strzyżenie',
    text: 'Damskie, męskie i dziecięce — precyzyjne cięcia dopasowane do rysów twarzy i stylu życia.',
  },
  {
    title: 'Koloryzacja',
    text: 'Odrosty, refleksy, balayage i dekoloryzacja — nawet przejście z ciemnego koloru do blondu.',
  },
  {
    title: 'Stylizacja',
    text: 'Modelowanie, fale i upięcia okolicznościowe — fryzury na co dzień i na wielkie wyjścia.',
  },
]

const PLACES = Object.fromEntries(RATINGS.map(({ person, place }) => [person, place]))
const SHOWN_REVIEWS = 6
const MIN_PER_PERSON = 2
let drawnReviews = null

function shuffle(list) {
  const pool = [...list]
  return list.map(() => pool.splice(Math.floor(Math.random() * pool.length), 1)[0])
}

// Najpierw po dwie opinie o Adze i o Gosi, potem dowolne z reszty, na końcu mieszamy kolejność.
function drawReviews() {
  const shuffled = shuffle(REVIEWS)
  const sure = Object.keys(PLACES).flatMap((person) =>
    shuffled.filter((review) => review.person === person).slice(0, MIN_PER_PERSON),
  )
  const rest = shuffled.filter((review) => !sure.includes(review))
  return shuffle([...sure, ...rest].slice(0, SHOWN_REVIEWS))
}

// Losowanie dopiero w przeglądarce: gotowy HTML zawsze ma pierwsze opinie z listy, więc
// zgadza się z Reactem. Zestaw zmienia się przy każdym wejściu na stronę, a przy
// przechodzeniu między zakładkami zostaje ten sam.
function useRandomReviews() {
  const [reviews, setReviews] = useState(drawnReviews ?? REVIEWS.slice(0, SHOWN_REVIEWS))

  useEffect(() => {
    drawnReviews ??= drawReviews()
    setReviews(drawnReviews)
  }, [])

  return reviews
}

export default function Home() {
  const reviews = useRandomReviews()

  return (
    <>
      <div className="hero">
        <div className="hero-copy">
          <h1>
            <span className="eyebrow">Salon fryzjerski w Brzostku</span>{' '}
            Twoje włosy{' '}<br />w dobrych rękach
          </h1>
          <p className="hero-lead">
            Dwie stylistki, jeden salon w sercu Brzostku. Nowoczesne koloryzacje,
            precyzyjne strzyżenia i stylizacje na każdą okazję — dla kobiet,
            mężczyzn i dzieci.
          </p>
          <p className="hero-call">Zadzwoń i umów wizytę</p>
          <CallButtons />
          <Link to="/oferta" className="link-underline">Zobacz cennik</Link>
          <ul className="hero-stats">
            {RATINGS.map(({ person, place, value, count, url }) => (
              <li key={person}>
                <a href={url} className="hero-stat" target="_blank" rel="noreferrer">
                  <span className="hero-stat-value"><span aria-hidden="true">★</span> {value}</span>
                  <span className="hero-stat-label">{person} · {place}</span>
                  <span className="hero-stat-label hero-stat-link">Google · {count}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-img photo-frame">
          <Photo monogram="SW" alt="Salon Strefa Włosów w Brzostku" priority />
        </div>
      </div>

      <section className="section section--services">
        <div className="section-head">
          <h2>Czym się zajmujemy</h2>
          <Link to="/oferta">Pełna oferta i cennik →</Link>
        </div>
        <div className="card-grid">
          {SERVICES.map(({ title, text }) => (
            <Link to="/oferta" className="card card--link" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="dark">
        <div className="meet">
          <div className="meet-photos">
            <div className="meet-photo photo-frame">
              <Photo monogram="A" alt="Aga Olszówka" />
            </div>
            <div className="meet-photo photo-frame">
              <Photo monogram="G" alt="Małgorzata Borowska" />
            </div>
          </div>
          <div>
            <p className="eyebrow">Poznaj nas</p>
            <h2>Aga i Gosia,{' '}<br />współzałożycielki</h2>
            <p>
              <strong>Aga Olszówka</strong> — mistrzyni koloryzacji i pracy z blondami.
              Cierpliwa, dokładna i dbająca o każdy detal.
            </p>
            <p>
              <strong>Małgorzata Borowska</strong> — przez lata prowadziła własny salon
              fryzur, dziś tworzy metamorfozy w Strefie Włosów. Specjalistka
              od koloryzacji i dekoloryzacji.
            </p>
            <Link to="/o-nas" className="link-underline">Poznaj nas bliżej →</Link>
          </div>
        </div>
      </section>

      <section className="section section--reviews">
        <div className="reviews-head">
          <p className="eyebrow">Opinie z Google</p>
          <h2>Co mówią nasi klienci</h2>
        </div>
        <div className="card-grid reviews-grid">
          {reviews.map(({ text, name, person }) => (
            <figure className="card review-card" key={name}>
              <div className="stars" role="img" aria-label="Ocena: 5 na 5">★★★★★</div>
              <blockquote>{text}</blockquote>
              <figcaption>
                <strong>{name}</strong> · Google
                <span className="review-about">{person} · {PLACES[person]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Cta
        title="Zapraszamy do Strefy Włosów"
        actions={(
          <div className="cta-actions">
            <CallButtons />
            <Link to="/kontakt">Dojazd i godziny otwarcia →</Link>
          </div>
        )}
      >
        {ADDRESS.street}, {ADDRESS.postalCode} {ADDRESS.city} — parter budynku, w którym
        znajdziesz też Żabkę i kebab Desperados.{' '}
        <span className="nowrap">Pn–pt 8:00–18:00</span>,{' '}
        <span className="nowrap">sob. 8:00–14:00</span>.
      </Cta>
    </>
  )
}
