import { Link, useParams } from 'react-router-dom'
import Photo from '../components/Photo'
import { CallButton } from '../components/CallButtons'
import Cta from '../components/Cta'
import NotFound from './NotFound'
import { GALLERIES } from '../data'

export default function Galeria() {
  const { stylistka } = useParams()
  const data = GALLERIES[stylistka]
  if (!data) return <NotFound />

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Galeria</p>
        <img className="gallery-logo" src={data.phone.logo} alt="" width="480" height="360" decoding="async" />
        <h1>{data.heading}</h1>
        <p className="lead">{data.lead}</p>
        <nav className="gallery-switch" aria-label="Wybierz stylistkę">
          {Object.entries(GALLERIES).map(([key, { name }]) => (
            <Link
              to={`/galeria/${key}`}
              state={{ keepScroll: true }}
              className={key === stylistka ? 'active' : undefined}
              aria-current={key === stylistka ? 'page' : undefined}
              key={key}
            >
              {name}
            </Link>
          ))}
        </nav>
      </div>

      <section className="section section--gallery" aria-label={data.heading}>
        <div className="gallery-grid">
          {data.tiles.map(({ label, tall, wide }) => (
            <div
              key={label}
              className={[
                'photo-frame',
                tall && 'gallery-tile--tall',
                wide && 'gallery-tile--wide',
              ].filter(Boolean).join(' ')}
            >
              <Photo label={label} alt={label} />
            </div>
          ))}
        </div>
        <p className="gallery-note">Galeria wkrótce zostanie uzupełniona o zdjęcia prac.</p>
      </section>

      <Cta title={data.cta} actions={<CallButton phone={data.phone} className={`call call--${stylistka}`} />} />
    </>
  )
}
