function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center mb-5">
      {eyebrow && <p className="text-uppercase text-primary fw-bold small mb-1">{eyebrow}</p>}
      <h2 className="fw-bold">{title}</h2>
      {subtitle && <p className="text-body-secondary mx-auto" style={{ maxWidth: '640px' }}>{subtitle}</p>}
    </div>
  )
}

export default SectionHeading