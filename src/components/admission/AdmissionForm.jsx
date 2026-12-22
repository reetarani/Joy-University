import { useEffect, useRef } from "react";
import StepIndicator from "./StepIndicator.jsx";
import FormField from "./FormField.jsx";
import Button from "../common/Button.jsx";
import ErrorMessage from "../common/ErrorMessage.jsx";
import { useAdmission } from "../../context/AdmissionContext.jsx";
import { admissionSteps } from "../../data/admissionFields.js";
import "./AdmissionForm.css";

export default function AdmissionForm() {
  const { step, values, errors, attempt, status, setValue, next, back, submit, isLast } = useAdmission();
  const current = admissionSteps[step];
  const formRef = useRef(null);
  const stepNoteRef = useRef(null);
  const previousStep = useRef(step);

  // When the step changes, move focus to the step note so screen readers announce it
  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step;
      stepNoteRef.current?.focus();
    }
  }, [step]);

  // After a failed Next/Submit, move focus to the first field with an error
  useEffect(() => {
    if (attempt === 0) return;
    formRef.current?.querySelector(".field--error input, .field--error select")?.focus();
  }, [attempt]);

  if (status === "success") {
    return <div className="admission__panel"><p role="status">Your application has been submitted.</p></div>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLast) submit();
    else next();
  };

  return (
    <form ref={formRef} className="admission__panel" noValidate onSubmit={handleSubmit}>
      <StepIndicator steps={admissionSteps.map((s) => s.label)} currentStep={step} />
      <p ref={stepNoteRef} tabIndex={-1} className="visually-hidden">
        Step {step + 1} of {admissionSteps.length}: {current.label}
      </p>
      {current.title && <h3 className="admission__step-title">{current.title}</h3>}
      <div className="form-grid">
        {current.fields.map((f) => (
          <FormField key={f.name} field={f} value={values[f.name]} error={errors[f.name]} onChange={(v) => setValue(f.name, v)} />
        ))}
      </div>
      {status === "error" && <ErrorMessage>Your application could not be submitted. Please try again.</ErrorMessage>}
      <div className="form-actions">
        {step > 0 ? <Button variant="secondary" onClick={back}>Back</Button> : <span />}
        <Button type="submit" disabled={status === "submitting"}>{isLast ? "Submit" : "Next"}</Button>
      </div>
    </form>
  );
}