import { Link } from 'react-router-dom'

function Button({ children, to, variant = 'primary', size = '', ...rest }) {
  const classes = `btn btn-${variant} rounded-pill px-4 ${size}`

  if (to) {
    return <Link to={to} className={classes}>{children}</Link>
  }
  return <button className={classes} {...rest}>{children}</button>
}

export default Button