import { PHONES } from '../data'

// Dwie równorzędne stylistki — zawsze oba numery obok siebie.
export default function CallButtons({ className = '' }) {
  return (
    <div className={`call-buttons ${className}`.trim()}>
      {[PHONES.aga, PHONES.gosia].map(({ tel, display, short }) => (
        <a href={`tel:${tel}`} className="pill" key={tel}>{short} · {display}</a>
      ))}
    </div>
  )
}
