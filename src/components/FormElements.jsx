export function InputField({ label, id, required, error, ...props }) {
  return (
    <label className="field">
      {label ? (
        <span className="field-label">
          {label}
          {required ? ' *' : ''}
        </span>
      ) : null}
      <input id={id} className={`field-input ${error ? 'field-input-error' : ''}`} {...props} />
      {error ? <span className="field-error">{error}</span> : null}
    </label>
  )
}

export function TextAreaField({ label, id, required, error, ...props }) {
  return (
    <label className="field">
      {label ? (
        <span className="field-label">
          {label}
          {required ? ' *' : ''}
        </span>
      ) : null}
      <textarea id={id} className={`field-input ${error ? 'field-input-error' : ''}`} {...props} />
      {error ? <span className="field-error">{error}</span> : null}
    </label>
  )
}

export function SelectField({ label, id, required, error, children, ...props }) {
  return (
    <label className="field">
      {label ? (
        <span className="field-label">
          {label}
          {required ? ' *' : ''}
        </span>
      ) : null}
      <select id={id} className={`field-input ${error ? 'field-input-error' : ''}`} {...props}>
        {children}
      </select>
      {error ? <span className="field-error">{error}</span> : null}
    </label>
  )
}

