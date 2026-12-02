function StatCard({ value, label }) {
  return (
    <div className="text-center">
      <h3 className="display-6 fw-bold mb-0">{value}</h3>
      <p className="mb-0">{label}</p>
    </div>
  )
}

export default StatCard