function Pill({ variant = 'filled', image, alt = '', children }) {
  if (variant === 'image') {
    return <img src={image} alt={alt} className="pill pill-image object-fit-cover" />
  }

  const variantClass = variant === 'filled' ? 'pill-filled' : 'pill-outline'

  return <span className={`pill ${variantClass}`}>{children}</span>
}

export default Pill