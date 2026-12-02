function ServiceCard({ icon, title, summary }) {
  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="card-body text-center p-4">
        <i className={`bi ${icon} display-4 text-primary`}></i>
        <h5 className="card-title mt-3">{title}</h5>
        <p className="card-text text-body-secondary">{summary}</p>
      </div>
    </div>
  )
}

export default ServiceCard