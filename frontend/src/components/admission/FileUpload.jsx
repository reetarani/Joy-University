import { Upload } from "lucide-react";
import "./FileUpload.css";

export default function FileUpload({ label, name, file, onChange, className = "" }) {
  return (
    <div className={`field ${className}`}>
      <span className="field__label" id={`${name}-label`}>{label}</span>
      <label className="upload">
        <Upload size={22} aria-hidden="true" />
        <span className="upload__name">{file ? file.name : "Choose file"}</span>
        <input type="file" name={name} aria-labelledby={`${name}-label`} onChange={(e) => onChange(e.target.files[0] || null)} />
      </label>
    </div>
  );
}
