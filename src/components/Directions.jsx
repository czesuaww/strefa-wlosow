import { useState } from 'react'
import { ADDRESS } from '../data'

const query = encodeURIComponent(`${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}`)

// Mapa Google waży więcej niż cała strona i ustawia ciasteczka,
// dlatego ładuje się dopiero po kliknięciu.
export default function Directions() {
  const [open, setOpen] = useState(false)

  return (
    <div className="map-frame">
      {open ? (
        <iframe
          src={`https://maps.google.com/maps?q=${query}&z=16&output=embed`}
          title="Mapa dojazdu do salonu Strefa Włosów w Brzostku"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="map-cover">
          <p className="map-cover-title">{ADDRESS.street}<br />{ADDRESS.city}</p>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
            className="pill"
            target="_blank"
            rel="noreferrer"
          >
            Wyznacz trasę
          </a>
          <button type="button" className="pill pill--outline" onClick={() => setOpen(true)}>
            Pokaż mapę
          </button>
          <p className="map-cover-note">Mapa wczyta się z Google.</p>
        </div>
      )}
    </div>
  )
}
