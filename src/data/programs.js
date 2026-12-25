import { Stethoscope, Smile, HeartPulse, Activity, Pill, ShieldPlus, Cpu, Sprout, Scale, ConciergeBell, FlaskConical, GraduationCap, Ear, Hand, Accessibility } from "lucide-react";

export const programs = [
  { title: "School of Medicine", count: 5, Icon: Stethoscope },
  { title: "School of Dentistry", count: 1, Icon: Smile },
  { title: "School of Nursing", count: 8, Icon: HeartPulse },
  { title: "Physical Therapy", count: 3, Icon: Activity },
  { title: "Pharmacy", count: 1, Icon: Pill },
  { title: "Public Health", count: 1, Icon: ShieldPlus },
  { title: "Computer Science", count: 6, Icon: Cpu },
  { title: "Agriculture", count: 2, Icon: Sprout },
  { title: "Law & Justice", count: 2, Icon: Scale },
  { title: "Hotel Management", count: 4, Icon: ConciergeBell },
  { title: "Medical Laboratory", count: 4, Icon: FlaskConical },
  { title: "Education", count: 2, Icon: GraduationCap },
];

export const comingSoon = [
  { title: "Speech & Hearing", Icon: Ear },
  { title: "Occupational Therapy", Icon: Hand },
  { title: "Rehabilitation Medicine", Icon: Accessibility },
];


// ---------- Academics page (content taken from the existing Joy University Academics page) ----------
// curriculum / faculty: "#" is a placeholder until you have the page. Use null to hide a link.
const HEALTH = "HEALTH SCIENCES";
const ENGINEERING = "ENGINEERING";
const HUMANITIES = "HUMANITIES";
const school = (name, tag, links = {}) => ({ name, tag, curriculum: "#", faculty: `/teaching-faculty?school=${encodeURIComponent(name)}`, ...links });

export const academicsIntro = {
  eyebrow: "ACADEMICS",
  title: "Schools & Academics",
  subtitle: "Explore the schools and academic disciplines offered across Joy University.",
};

export const schoolGroups = [
  {
    number: "01",
    kicker: "SCHOOL OF HEALTH SCIENCES",
    title: "Health Sciences",
    description: "Programs and academic disciplines focused on healthcare, medicine and allied health sciences.",
    schools: [
      school("School of Medicine", HEALTH, { curriculum: "/curriculum-statement" }),
      school("School of Dentistry", HEALTH),
      school("School of Nursing", HEALTH),
      school("School of Pharmacy", HEALTH),
      school("School of Physical Therapy", HEALTH),
      school("School of Speech and Hearing", HEALTH),
      school("School of Occupational Therapy", HEALTH),
      school("School of Rehabilitation Medicine", HEALTH),
      school("School of Public Health", HEALTH),
      school("School of Clinical Psychology", HEALTH),
    ],
  },
  {
    number: "02",
    kicker: "SCHOOL OF ENGINEERING",
    title: "Engineering",
    description: "Engineering programs spanning technology, infrastructure, manufacturing and applied sciences.",
    schools: [
      school("School of Computer Sciences", ENGINEERING),
      school("School of Agricultural Sciences", ENGINEERING),
      school("School of Aeronautical Engineering", ENGINEERING),
      school("School of Automobile Engineering", ENGINEERING),
      school("School of Mechanical Engineering", ENGINEERING),
      school("School of Electronic Engineering", ENGINEERING),
      school("School of Biomedical Engineering", ENGINEERING),
      school("School of Chemical Engineering", ENGINEERING),
      school("School of Material Engineering", ENGINEERING),
      school("School of Civil Engineering", ENGINEERING),
    ],
  },
  {
    number: "03",
    kicker: "SCIENCE & PROFESSIONAL STUDIES",
    title: "Science & Professional Schools",
    description: null,
    schools: [
      school("School of Science", "SCIENCE"),
      school("School of Life Science", "SCIENCE"),
      school("School of Hotel Management", "PROFESSIONAL"),
      school("School of Marine Biology & Oceanography", "SCIENCE"),
      school("School of Finance and Economy", "BUSINESS"),
      school("School of Business Administration", "BUSINESS"),
      school("School of Law", "LAW"),
      school("School of Clinical Psychology", "PSYCHOLOGY", { curriculum: null }),
    ],
  },
  {
    number: "04",
    kicker: "HUMANITIES",
    title: "Humanities",
    description: "Academic disciplines exploring society, culture, communication, education, history and the arts.",
    schools: [
      school("School of Education", HUMANITIES),
      school("School of Geography", HUMANITIES),
      school("School of History", HUMANITIES),
      school("School of Political Science", HUMANITIES),
      school("School of Anthropology", HUMANITIES),
      school("School of Sociology", HUMANITIES),
      school("School of Fashion Design", "ART & DESIGN"),
      school("School of Music and Fine Art", "ART & MUSIC"),
      school("School of Language", "LANGUAGE"),
      school("School of Journalism and Communication", "COMMUNICATION"),
    ],
  },
];

export const usefulResources = {
  kicker: "QUICK LINKS",
  title: "Useful Resources",
  items: [
    { title: "Current Students", text: "Resources and information for students", to: "#" },
    { title: "Current Teaching Faculty", text: "Faculty information and resources", to: "/teaching-faculty" },
    { title: "Fee Structure", text: "View program fee information", to: "/fee-structure" },
    { title: "Partnership", text: "Explore university partnerships", to: "#" },
    { title: "Media", text: "Latest university news and media", to: "#" },
    { title: "Giving to Joy", text: "Support the university community", to: "#" },
  ],
};