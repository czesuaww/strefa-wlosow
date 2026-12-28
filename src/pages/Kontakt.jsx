import Directions from '../components/Directions'
import CallPlates from '../components/CallPlates'
import { ADDRESS, FAQ, HOURS, SOCIALS } from '../data'

export default function Kontakt() {
  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Kontakt</p>
        <h1>Umów wizytę</h1>
        <p className="lead">
          Zadzwoń do wybranej stylistki albo po prostu wpadnij do salonu —
          jesteśmy dwie minuty autem od rynku.
        </p>
      </div>

      <section className="contact-grid" aria-label="Dane kontaktowe">
        <div className="contact-cards">
          <div className="card">
            <h2 className="card-label">Telefon</h2>
            <CallPlates />
            <p className="contact-note">
              Powiedz, jakiej usługi potrzebujesz i jak długie masz włosy — łatwiej
              będzie podać cenę i dobrać termin.
            </p>
          </div>

          <div className="card">
            <h2 className="card-label">Adres</h2>
            <address>{ADDRESS.street}<br />{ADDRESS.postalCode} {ADDRESS.city}</address>
            <p className="contact-note">
              Parter budynku, w którym są Żabka i&nbsp;Kebab Desperado, parking przy
              salonie. Od rynku to 1,5&nbsp;km drogą krajową nr&nbsp;73 w stronę Pilzna.
              Jadąc z Pilzna, trafisz do nas jeszcze przed rynkiem.
            </p>
          </div>

          <div className="card">
            <h2 className="card-label">Godziny otwarcia</h2>
            <ul className="price-list">
              {HOURS.map(({ label, hours }) => (
                <li className="price-row" key={label}>
                  <span>{label}</span>
                  <span className="leader" />
                  <span className="price">{hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {SOCIALS.length > 0 && (
            <div className="card">
              <h2 className="card-label">Social media</h2>
              <div className="call-buttons">
                {SOCIALS.map(({ name, url }) => (
                  <a href={url} className="pill pill--outline" target="_blank" rel="noreferrer" key={name}>{name}</a>
                ))}
              </div>
            </div>
          )}
        </div>

        <Directions />
      </section>

      <section className="section section--faq">
        <h2>Częste pytania</h2>
        <div className="faq">
          {FAQ.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
