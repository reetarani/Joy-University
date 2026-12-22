import AdmissionForm from "./AdmissionForm.jsx";
import SectionHeader from "../common/SectionHeader.jsx";
import { AdmissionProvider } from "../../context/AdmissionContext.jsx";
import { siteContent } from "../../data/siteContent.js";
import "./AdmissionForm.css";

// id="apply" is the target of the hero's "Apply Now" button.
export default function AdmissionSection() {
  const { lead, title, subtitle, formTitle } = siteContent.admission;
  return (
    <section id="apply" className="section admission">
      <div className="container">
        <p className="admission__lead">{lead}</p>
        <SectionHeader title={title} subtitle={subtitle} />
        <h3 className="admission__form-title">{formTitle}</h3>
        <AdmissionProvider><AdmissionForm /></AdmissionProvider>
      </div>
    </section>
  );
}
