import { Link, useParams, Navigate } from 'react-router-dom'
import Photo from '../components/Photo'
import Footer from '../components/Footer'
import { GALLERIES } from '../data'

export default function Galeria() {
  const { stylistka = 'aga' } = useParams()
  const data = GALLERIES[stylistka]
  if (!data) return <Navigate to="/galeria/aga" replace />

  const other = stylistka === 'aga' ? 'gosia' : 'aga'

  return (
    <>
      <header className="page-head" style={{ paddingBottom: 40 }}>
        <p className="eyebrow">GALERIA</p>
        <h1>{data.heading}</h1>
        <p className="lead" style={{ maxWidth: '52ch', marginBottom: 32 }}>{data.lead}</p>
        <div className="gallery-switch">
          <Link to="/galeria/aga" className={stylistka === 'aga' ? 'active' : ''}>Aga</Link>
          <Link to="/galeria/gosia" className={stylistka === 'gosia' ? 'active' : ''}>Gosia</Link>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 16, paddingBottom: 80 }}>
        <div className="gallery-grid">
          {data.tiles.map((tile) => (
            <div
              key={tile.label}
              className={[
                'gallery-tile',
                'photo-frame',
                tile.tall ? 'gallery-tile--tall' : '',
                tile.wide ? 'gallery-tile--wide' : '',
              ].filter(Boolean).join(' ')}
            >
              <Photo label={tile.label} alt={tile.label} />
            </div>
          ))}
        </div>
        <p className="gallery-note">Galeria wkrótce zostanie uzupełniona o zdjęcia prac.</p>
      </section>

      <section className="section" style={{ paddingBottom: 96 }}>
        <div className="cta-banner">
          <h2>{data.cta}</h2>
          <a href={`tel:${data.phone.tel}`} className="pill pill--light">{data.phone.display}</a>
        </div>
      </section>

      <Footer
        variant="short"
        links={[
          { to: '/', label: 'Strona główna' },
          { to: `/galeria/${other}`, label: `Galeria ${GALLERIES[other].name === 'Aga' ? 'Agi' : 'Gosi'}` },
          { to: '/kontakt', label: 'Kontakt' },
        ]}
      />
    </>
  )
}
