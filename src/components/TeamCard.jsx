function TeamCard({ fullName, role, bio }) {
  return (
    <div className="card h-100 text-center border-0 shadow-sm">
      <div className="card-body">
        <i className="bi bi-person-circle display-3 text-secondary"></i>
        <h5 className="mt-2 mb-0">{fullName}</h5>
        <p className="text-primary small">{role}</p>
        <p className="text-body-secondary small">{bio}</p>
      </div>
    </div>
  )
}

export default TeamCard