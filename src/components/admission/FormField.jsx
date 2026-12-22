import Input from "../common/Input.jsx";
import ChoiceGroup from "./ChoiceGroup.jsx";
import FileUpload from "./FileUpload.jsx";

// Renders the right control for a field definition from data/admissionFields.js
export default function FormField({ field, value, error, onChange }) {
  const { name, label, type = "text", options, required, full, autoComplete } = field;
  const className = full ? "form-grid__full" : "";

  if (type === "choice") return <ChoiceGroup {...{ name, label, options, required, error, className, value }} onChange={onChange} />;
  if (type === "file") return <FileUpload {...{ name, label, className }} file={value} onChange={onChange} />;
  return <Input {...{ name, label, type, options, required, error, className, autoComplete }} value={value} onChange={(e) => onChange(e.target.value)} />;
}