import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container">
        <div className="row gy-3">
          <div className="col-12 col-md-6">
            <h5>CREDEx Center</h5>
            <p className="small mb-0">The Credentialing Assessment Authority</p>
          </div>
          <div className="col-12 col-md-6 text-md-end">
            <Link to="/contact" className="text-light me-3">Contact</Link>
            <Link to="/partner" className="text-light">Become a Partner</Link>
          </div>
        </div>
        <hr />
        <p className="small text-center mb-0">© 2026 CREDEx Center (student rehaul project)</p>
      </div>
    </footer>
  )
}

export default Footer