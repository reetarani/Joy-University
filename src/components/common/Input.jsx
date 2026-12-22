import "./Input.css";

// One component for text-like inputs and selects (type="select" + options).
export default function Input({ label, name, type = "text", options = [], required, error, className = "", ...rest }) {
  const id = `field-${name}`;
  const common = {
    id, name, required, className: "field__control",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
    ...rest,
  };
  return (
    <div className={`field ${error ? "field--error" : ""} ${className}`}>
      <label className="field__label" htmlFor={id}>{label}{required && " *"}</label>
      {type === "select" ? (
        <select {...common}>
          <option value="">Please choose an option</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} {...common} />
      )}
      {error && <p id={`${id}-error`} className="field__error" role="alert">{error}</p>}
    </div>
  );
}
