export const pages = [
  { label: "Home", path: "/" },
  { label: "Discover", path: "/discover" },
  { label: "About US", path: "/about-us" },
  { label: "Research", path: "/research" },
  { label: "Academics", path: "/academics" },
  { label: "Courses", path: "/courses" },
  { label: "Curriculum Statement", path: "/curriculum-statement" },
  { label: "Admissions", path: "/admissions" },
  { label: "Library J-Plan", path: "/library-j-plan" },
  { label: "Hospital Affiliation", path: "/hospital-affiliation" },
  { label: "Fee Structure", path: "/fee-structure" },
  { label: "Leadership and Administration", path: "/leadership-and-administration" },
  { label: "Teaching Faculty", path: "/teaching-faculty" },
  { label: "Accreditation Statement", path: "/accreditation-statement" },
  { label: "Blog", path: "/blog" },
  { label: "MyJoy", path: "/myjoy" },
];

const by = Object.fromEntries(pages.map((p) => [p.label, p]));

// Header menu
export const mainNav = [
  by["Home"],
  by["Discover"],
  { ...by["About US"], children: [by["Leadership and Administration"], by["Accreditation Statement"], by["Hospital Affiliation"]] },
  by["Research"],
  { ...by["Academics"], children: [by["Library J-Plan"]] },
  { ...by["Admissions"], children: [by["Fee Structure"]] },
  by["Blog"],
];
export const portalLink = by["MyJoy"];
