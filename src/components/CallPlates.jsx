import { PHONES } from '../data'

// Logo wpuszczone w złotą tabliczkę z numerem: Aga z lewej, Gosia w lustrzanym odbiciu.
export default function CallPlates() {
  return (
    <div className="people">
      {Object.entries(PHONES).map(([id, { tel, display, dative, logo }]) => (
        <a href={`tel:${tel}`} className={`person person--${id}`} key={id}>
          <img className="person-logo" src={logo} alt="" width="480" height="360" decoding="async" />
          <span className="person-plate">
            <span className="person-name">Zadzwoń do {dative}</span>{' '}
            <span className="person-tel">{display}</span>
          </span>
        </a>
      ))}
    </div>
  )
}
