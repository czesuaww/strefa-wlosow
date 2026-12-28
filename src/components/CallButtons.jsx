import { PHONES } from '../data'

// Logo i przycisk z numerem to jeden link — kliknięcie w logo też dzwoni.
// Oba pliki mają okrąg tej samej wielkości na środku, więc loga stoją równo.
export function CallButton({ phone: { tel, display, short, logo }, className = 'call' }) {
  return (
    <a href={`tel:${tel}`} className={className}>
      <img className="call-logo" src={logo} alt="" width="480" height="360" decoding="async" />
      <span className="pill">{short} · {display}</span>
    </a>
  )
}

// Dwie równorzędne stylistki — zawsze oba numery razem (na telefonie jeden pod drugim).
export default function CallButtons() {
  return (
    <div className="call-buttons">
      {[PHONES.aga, PHONES.gosia].map((phone) => <CallButton phone={phone} key={phone.tel} />)}
    </div>
  )
}
