import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import logo from '../assets/CRED-3-2.png'

const links = [
  { id: 1, label: 'Home', path: '/' },
  { id: 2, label: 'Services', path: '/services' },
  { id: 3, label: 'Directory', path: '/directory' },
  { id: 4, label: 'Verification', path: '/verification' },
  { id: 5, label: 'Partner', path: '/partner' },
  { id: 6, label: 'Contact', path: '/contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="navbar navbar-expand-lg bg-primary navbar-dark sticky-top">
      <div className="container">
        <Link to="/" onClick={() => setIsOpen(false)}>
          <img src={logo} alt="CREDEx logo" height="40" className="d-block" />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            {links.map((link) => (
              <li className="nav-item" key={link.id}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar