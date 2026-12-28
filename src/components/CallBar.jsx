import { PHONES } from '../data'

// Pasek na dole ekranu, tylko na telefonie (widoczność w index.css).
export default function CallBar() {
  return (
    <nav className="call-bar" aria-label="Zadzwoń do salonu">
      {[PHONES.aga, PHONES.gosia].map(({ tel, dative }) => (
        <a href={`tel:${tel}`} className="pill" key={tel}>Zadzwoń do {dative}</a>
      ))}
    </nav>
  )
}
