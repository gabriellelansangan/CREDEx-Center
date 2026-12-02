function InfoPanel({ title, rows }) {
  return (
    <div className="bg-dark text-light p-4 h-100">
      {title && <h2 className="h5 pb-3 border-bottom border-secondary">{title}</h2>}
      {rows.map((row) => (
        <div className="row py-2" key={row.id}>
          <div className="col-4 text-secondary small">{row.label}</div>
          <div className="col-8">{row.value}</div>
        </div>
      ))}
    </div>
  )
}

export default InfoPanel