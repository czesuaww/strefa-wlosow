// Zdjęcie albo — dopóki go nie ma — ozdobna ramka z monogramem lub podpisem.
// priority: zdjęcie widoczne od razu po wejściu (hero), ładowane bez opóźnienia.
export default function Photo({ src, alt = '', label, monogram, priority = false }) {
  if (src) {
    return (
      <img
        className="photo"
        src={src}
        alt={alt}
        decoding="async"
        {...(priority ? { fetchpriority: 'high' } : { loading: 'lazy' })}
      />
    )
  }
  return (
    <div className="photo-placeholder" aria-hidden={label ? undefined : true}>
      {monogram && <span className="photo-monogram">{monogram}</span>}
      {label && <span>{label}</span>}
    </div>
  )
}
