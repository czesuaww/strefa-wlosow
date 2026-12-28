import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page-head page-head--alone">
      <p className="eyebrow">BŁĄD 404</p>
      <h1>Nie ma takiej strony</h1>
      <p className="lead">Adres jest nieprawidłowy albo strona została przeniesiona.</p>
      <Link to="/" className="pill">Wróć na stronę główną</Link>
    </div>
  )
}
