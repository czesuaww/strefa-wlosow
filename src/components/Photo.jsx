// Placeholder zdjęcia — gdy klient dostarczy fotografie, wystarczy podać src.
export default function Photo({ src, alt = '', label }) {
  if (src) {
    return <img className="photo" src={src} alt={alt} loading="lazy" />
  }
  return (
    <div className="photo-placeholder" role="img" aria-label={alt || label}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      {label && <span>{label}</span>}
    </div>
  )
}
