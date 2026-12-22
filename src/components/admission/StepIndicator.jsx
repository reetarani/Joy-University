import { Check } from "lucide-react";
import "./StepIndicator.css";

export default function StepIndicator({ steps, currentStep }) {
  return (
    <ol className="steps" aria-label="Application progress">
      {steps.map((label, i) => {
        const state = i < currentStep ? "complete" : i === currentStep ? "current" : "";
        return (
          <li key={label} className={`steps__item ${state && `steps__item--${state}`}`} aria-current={i === currentStep ? "step" : undefined}>
            <span className="steps__marker">{state === "complete" ? <Check size={18} aria-hidden="true" /> : i + 1}</span>
            <span className="steps__label">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}