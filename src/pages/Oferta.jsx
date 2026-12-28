import Cta from '../components/Cta'
import { ADDRESS, OFFER } from '../data'

const LENGTHS = [1, 2, 3, 4]

function LengthTable({ caption, rows }) {
  return (
    <>
      <table className="length-table">
        <caption className="visually-hidden">{caption} — ceny w zł według długości włosów</caption>
        <thead>
          <tr>
            <th scope="col">Długość</th>
            {LENGTHS.map((n) => <th scope="col" key={n}>{n}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, prices]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {prices.map((price, i) => <td key={LENGTHS[i]}>{price}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="length-legend">Ceny w zł · 1 — włosy krótkie, 4 — bardzo długie</p>
    </>
  )
}

export default function Oferta() {
  return (
    <>
      <div className="about-hero">
        <div>
          <p className="eyebrow">Fryzjer w Brzostku</p>
          <h1>Oferta i cennik</h1>
          <p>
            Przy koloryzacji, zabiegach i trwałej cena zależy od długości włosów{' '}
            <span className="nowrap">w skali 1–4.</span> Zadzwoń, a dobierzemy usługę
            do Twoich włosów.
          </p>
        </div>
        <figure className="length-guide">
          <div className="length-guide-ring">
            <img
              src={`${import.meta.env.BASE_URL}dlugosc-wlosow.webp`}
              alt="Skala długości włosów — poziomy 1 do 4 zaznaczone na włosach modelki"
              width="720"
              height="915"
              decoding="async"
            />
          </div>
          <figcaption>
            Skala długości włosów <strong>1–4</strong> — od krótkich (1) po bardzo długie (4)
          </figcaption>
        </figure>
      </div>

      <section className="offer-grid" aria-label="Cennik">
        {OFFER.map(({ title, desc, lengthItems, items, note }) => (
          <div className="card" key={title}>
            <h2>{title}</h2>
            <p className="desc">{desc}</p>
            {lengthItems && <LengthTable caption={title} rows={lengthItems} />}
            {items && (
              <ul className="price-list">
                {items.map(([name, price]) => (
                  <li className="price-row" key={name}>
                    <span>{name}</span>
                    <span className="leader" />
                    <span className="price">{price}</span>
                  </li>
                ))}
              </ul>
            )}
            {note && <p className="offer-note">{note}</p>}
          </div>
        ))}
      </section>

      <Cta title="Nie widzisz swojej usługi?">
        Zapytaj telefonicznie, na przykład o strzyżenie dziecięce, modelowanie albo
        dekoloryzację. Możesz też wpaść do salonu:{' '}
        <span className="nowrap">{ADDRESS.street}</span>, {ADDRESS.city}.
      </Cta>
    </>
  )
}
