import { createContext, useCallback, useContext, useState } from "react";
import { admissionSteps } from "../data/admissionFields.js";
import { submitAdmission } from "../services/admissionService.js";

const AdmissionContext = createContext(null);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const initialValues = Object.fromEntries(
  admissionSteps.flatMap((s) => s.fields).map((f) => [f.name, f.type === "file" ? null : ""])
);

export function AdmissionProvider({ children }) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [attempt, setAttempt] = useState(0);        // counts failed Next/Submit clicks (used to focus the first error)
  const [status, setStatus] = useState("idle");     // idle | submitting | success | error

  const setValue = useCallback((name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
  }, []);

  const validateStep = (index) => {
    const found = {};
    admissionSteps[index].fields.forEach((f) => {
      const v = values[f.name];
      if (f.required && !v) found[f.name] = "This field is required.";
      else if (f.type === "email" && v && !EMAIL.test(v)) found[f.name] = "Enter a valid email address.";
    });
    setErrors(found);
    const valid = Object.keys(found).length === 0;
    if (!valid) setAttempt((a) => a + 1);
    return valid;
  };

  const next = () => { if (validateStep(step)) setStep((s) => s + 1); };
  const back = () => setStep((s) => Math.max(0, s - 1));
  const submit = async () => {
    if (!validateStep(step)) return;
    setStatus("submitting");
    try { await submitAdmission(values); setStatus("success"); }
    catch { setStatus("error"); }
  };

  const value = { step, values, errors, attempt, status, setValue, next, back, submit, isLast: step === admissionSteps.length - 1 };
  return <AdmissionContext.Provider value={value}>{children}</AdmissionContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAdmission() {
  const ctx = useContext(AdmissionContext);
  if (!ctx) throw new Error("useAdmission must be used inside <AdmissionProvider>");
  return ctx;
}
