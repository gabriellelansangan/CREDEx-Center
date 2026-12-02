function PageHero({ title, subtitle }) {
  return (
    <section className="bg-primary py-5">
      <div className="container py-4">
        <h1 className="display-heading mb-3">{title}</h1>
        {subtitle && <p className="fs-4 mb-0">{subtitle}</p>}
      </div>
    </section>
  )
}

export default PageHero