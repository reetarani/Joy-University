const school = (title, eyebrow, ...cards) => ({ title, eyebrow, cards });
const list = (...rows) => rows.map((r) => r.split("|")).map(([level, name, text]) => [level, name, text]);

export const courses = {
  tab: "Courses", eyebrow: "ACADEMICS", title: "Course Offered",
  intro: ["Explore the academic programs offered across the Schools and Departments of Joy University."],
  sections: [
    school("School of Medicine", "SCHOOL OF MEDICINE", ...list(
      "MEDICAL PROGRAM|MD / MBBS Program|Doctor of Medicine and Bachelor of Medicine, Bachelor of Surgery programs.",
      "PHYSICIAN ASSISTANT|Associate of Physician Assistant (ASPA)", "PHYSICIAN ASSISTANT|Bachelor of Physician Assistant (BSPA)",
      "POSTGRADUATE|Master of Science in Basic Science Specialities", "RESEARCH PROGRAM|MD-PhD / MS-PhD / DM-PhD / MCh-PhD Program")),
    school("School of Dentistry", "SCHOOL OF DENTISTRY", ...list("DENTISTRY|DDS / BDS Program")),
    school("School of Nursing", "SCHOOL OF NURSING", ...list(
      "CERTIFICATE|Certificate of Nursing (CN)", "ASSOCIATE|Associate of Science in Nursing (ASN)",
      "BACHELOR|Bachelor of Science in Nursing (BSN)", "MASTER|Master of Science in Nursing (MSN)",
      "MSN SPECIALIZATIONS|Nursing Specializations|Nursing Education, Nursing Research, Advanced Nursing Practice, Community Health Nursing, Mental Health Nursing, Maternal Health Nursing, Child Health Nursing")),
    school("School of Physical Therapy", "SCHOOL OF PHYSICAL THERAPY", ...list(
      "ASSOCIATE|Associate of Science in Physical Therapy (ASPT)", "BACHELOR|Bachelor of Science in Physical Therapy (BSPT)", "MASTER|Master of Science in Physical Therapy (MSPT)")),
    school("School of Pharmacy", "SCHOOL OF PHARMACY", ...list("PHARMACY|Doctor of Pharmacy (Pharm D)")),
    school("School of Public Health", "SCHOOL OF PUBLIC HEALTH", ...list("PUBLIC HEALTH|Master of Public Health (MPH)")),
    school("Additional Schools", "UPCOMING PROGRAMS", ...list(
      "COMING UP|School of Speech and Hearing", "COMING UP|School of Occupational Therapy", "COMING UP|School of Rehabilitation Medicine")),
    school("School of Language", "SCHOOL OF LANGUAGE", ...list("BACHELOR|Bachelor of Arts in Santhali (BA)", "MASTER|Master of Arts in Santhali (MA)")),
    school("School of Agriculture", "SCHOOL OF AGRICULTURE", ...list("BACHELOR|Bachelor of Technology (B TechAgr)", "MASTER|Master of Technology (M TechAgr)")),
    school("Computer Sciences", "COMPUTER SCIENCES", ...list(
      "CERTIFICATE|Certificate in Computer Application (CCA)", "ASSOCIATE|Associate of Computer Application (ACA)",
      "BACHELOR|Bachelor of Computer Application (BCA)", "BACHELOR|Bachelor of Technology (B Tech)",
      "MASTER|Master of Computer Application (MCA)", "RESEARCH|Master of Technology – Doctor of Philosophy (M Tech-PhD)")),
    school("Education", "EDUCATION", ...list("CERTIFICATE|Certificate of Educational Technology (CET)", "BACHELOR|Bachelor of Education (B Ed)", "MASTER|Master of Education (M Ed)")),
    school("Hotel Management", "HOTEL MANAGEMENT", ...list(
      "CERTIFICATE|Certificate of Hotel Management (CHM)", "ASSOCIATE|Associate of Hotel Management (AHM)", "BACHELOR|Bachelor in Hotel Management (BHM)", "MASTER|Master of Hotel Management (MHM)")),
    school("Medical Laboratory Technology", "MEDICAL LABORATORY TECHNOLOGY", ...list(
      "CERTIFICATE|Certificate of Medical Laboratory Technology (CMLT)", "ASSOCIATE|Associate of Science in Medical Laboratory Technology (AS-MLT)",
      "BACHELOR|Bachelor of Science in Medical Laboratory Technology (BS-MLT)", "MASTER|Master of Science in Medical Laboratory Science (MS-MLS)")),
    school("Law & Justice", "LAW & JUSTICE", ...list("BACHELOR|Bachelor of Law (LLB)", "MASTER|Master of Law (LLM)")),
  ],
};
