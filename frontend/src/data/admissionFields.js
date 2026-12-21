// The admission form is built from this list. To add or change a field, edit it here only.
// type: text (default) | email | tel | date | select | choice | file
// full: span both columns      autoComplete: lets browsers and phones fill the field
export const admissionSteps = [
  {
    label: "Personal",
    title: null,
    fields: [
      { name: "firstName", label: "First name", required: true, autoComplete: "given-name" },
      { name: "lastName", label: "Last name", required: true, autoComplete: "family-name" },
      { name: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Other"], required: true, autoComplete: "sex" },
      { name: "dob", label: "Date of Birth", type: "date", required: true, autoComplete: "bday" },
      { name: "email", label: "Your email", type: "email", required: true, autoComplete: "email" },
      { name: "phone", label: "Phone Number", type: "tel", required: true, autoComplete: "tel" },
      { name: "address", label: "Mailing Address", full: true, autoComplete: "street-address" },
      { name: "city", label: "City", required: true, autoComplete: "address-level2" },
      { name: "state", label: "State", required: true, autoComplete: "address-level1" },
      { name: "zip", label: "Zip Code / Postal Code", required: true, autoComplete: "postal-code" },
      { name: "country", label: "Country", required: true, autoComplete: "country-name" },
    ],
  },
  {
    label: "Academic Information",
    title: "Academic Information",
    fields: [
      { name: "program", label: "Program Applied For", type: "select", required: true, options: ["Pre-Med Program", "MD Program", "PhD Program"] },
      { name: "semester", label: "Semester Applied For", type: "select", required: true, options: ["Summer Semester (May 2026)", "Fall Semester (Sep 2026)", "Spring Semester (Jan 2027)", "Summer Semester (Fall 2027)", "Fall Semester (Sep 2027)"] },
      { name: "education", label: "Highest level of Education", type: "select", required: true, options: ["Master and Above", "Bachelor", "High School Graduate"] },
      { name: "referral", label: "Referral Code", autoComplete: "off" },
      { name: "scholarship", label: "Apply for Scholarship? (If Yes, include cover letter with the supporting documents)", type: "choice", options: ["Yes", "No"], required: true, full: true },
    ],
  },
  {
    label: "Document Uploads",
    title: "Document Uploads",
    fields: [
      { name: "transcript", label: "College/School Transcript", type: "file" },
      { name: "certificate", label: "College/School Completion Certificate", type: "file" },
      { name: "coverLetter", label: "Cover Letter", type: "file" },
      { name: "otherDocument", label: "Other Supporting Document", type: "file" },
    ],
  },
];