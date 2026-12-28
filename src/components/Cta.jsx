import CallButtons from './CallButtons'

export default function Cta({ title, children, actions = <CallButtons /> }) {
  return (
    <section className="section section--cta">
      <div className="card cta">
        <div>
          <h2>{title}</h2>
          {children && <p>{children}</p>}
        </div>
        {actions}
      </div>
    </section>
  )
}
