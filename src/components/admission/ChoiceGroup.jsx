import { Fragment } from "react";
import "./AdmissionForm.css"; // holds the .segmented styles

export default function ChoiceGroup({ label, name, options, value, onChange, required, error, className = "" }) {
  return (
    <fieldset className={`field ${error ? "field--error" : ""} ${className}`}>
      <legend className="field__label">{label}{required && " *"}</legend>
      <div className="segmented">
        {options.map((o) => (
          <Fragment key={o}>
            <input type="radio" id={`${name}-${o}`} name={name} value={o} checked={value === o} required={required} onChange={() => onChange(o)} />
            <label htmlFor={`${name}-${o}`}>{o}</label>
          </Fragment>
        ))}
      </div>
      {error && <p className="field__error" role="alert">{error}</p>}
    </fieldset>
  );
}