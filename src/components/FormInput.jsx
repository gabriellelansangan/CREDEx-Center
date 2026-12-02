function FormInput({
  id,
  name,
  label,
  as = 'input',
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  rows = 4,
  children,
}) {
  const commonProps = {
    id,
    name: name || id,
    value,
    onChange,
    required,
  }

  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">{label}</label>

      {as === 'input' && (
        <input {...commonProps} type={type} placeholder={placeholder} className="form-control" />
      )}

      {as === 'textarea' && (
        <textarea {...commonProps} rows={rows} placeholder={placeholder} className="form-control" />
      )}

      {as === 'select' && (
        <select {...commonProps} className="form-select">
          {children}
        </select>
      )}
    </div>
  )
}

export default FormInput