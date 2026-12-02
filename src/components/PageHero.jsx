function PageHero({ title, subtitle }) {
  return (
    <section className="bg-primary text-white py-5">
      <div className="container text-center py-4">
        <h1 className="fw-bold">{title}</h1>
        {subtitle && <p className="lead mb-0">{subtitle}</p>}
      </div>
    </section>
  )
}

export default PageHero