import { Facebook, XTwitter, Youtube } from "../components/common/BrandIcons.jsx";

const IMG = "https://linen-dotterel-898986.hostingersite.com/wp-content/uploads/2026/07";

export const siteContent = {
  name: "Joy University",
  contact: { email: "info@domain.com", phone: "+1 XXXXXXXXX", country: "USA" },
  social: [
    { label: "Facebook", href: "#", Icon: Facebook },
    { label: "X-twitter", href: "#", Icon: XTwitter },
    { label: "Youtube", href: "#", Icon: Youtube },
  ],
  announcement: "Announcement : Lorem Ipsum is simply dummy text of the printing",
  hero: {
    title: "Explore 40+ Career-Focused Programs Across 15+ Schools",
    subtitle: "From Medicine and Nursing to Pharmacy, Technology, Law, Agriculture, and Hotel Management—build your future with globally relevant education.",
    cta: "Apply Now",
    image: `${IMG}/dom-fou-YRMWVcdyhmI-unsplash-1024x768.jpg`,
  },
  why: {
    title: "Why Joy University",
    paragraphs: [
      "The Joy University galvanize students and teaching faculty toward higher education at Joy University through multiple reasons. The University operates multiple programs in almost all the stream to impart higher education adopting Dutch Education System. All the courses are approved by Ministry of Education Aruba (MoE) through the Quality Institute of Public Health Aruba, accredited by Accreditation Organization of the Netherlands and Flanders, NVAO the Dutch Accrediting Agency for higher education, hence degree awarded by the Jo University is accepted everywhere in the World. The university operates in the areas of Health Sciences, Engineering and Computer Sciences, Science and Technology, Business, Hotel Management, Journalism and Humanities and many more. Secondly the ‘Teaching Learning Activities’ has been made smooth and absorbable through adoption of latest technology conducted by highly experienced teaching faculty who have excelled in their areas of teaching. Thirdly this university is indexed as ‘Non-Profit’ organization by the island government and offers all educational program in affordable cost, many of them are conducted on ‘Partially On-line Platform.",
      "More important reason for preferring the Joy University is its location at beautiful Caribbean Island. This island is located at Hurricane Free Zone, with Zero Crime Rate and is ‘One Happy Island’",
    ],
    cta: "Explore More",
    image: `${IMG}/dom-fou-YRMWVcdyhmI-unsplash-1024x768.jpg`,
  },
  // Counter targets (value) are taken from the hero headline: 15+ schools, 40+ programs.
  stats: [
    { value: 15, suffix: "+", label: "Schools" },
    { value: 40, suffix: "+", label: "Academic Programs" },
    { text: "UG | PG | Doctoral", label: "Degree Options" },
    { text: "Industry-Focused", label: "Curriculum" },
  ],
  programsSection: {
    title: "Explore Our Academic Programs",
    subtitle: "Choose from world-class programmes across healthcare, technology, agriculture, law, and professional studies.",
    link: "Explore",
  },
  comingSoonTitle: "Coming Soon",
  discover: {
    title: "Discover Your Future",
    text: "The Joy University is located at sun-rise area of the island and housed at Baby Beach. The tourists visiting Aruba, take joy ride to baby beach, thus Joy University. The university is fostering good teaching learning environment at the campus. There are adequate infrastructure like class rooms, reading space, Library and  recreation center like gym and basketball courts for boys and girls. Moreover, baby beach is minute away from the campus and is right place to chill out for both students and teaching faculty. All types of food are available in the university canteen. Among many Sand & Beaches are attraction for the tourists, but important thing is …………….soul escape with making a bust scen appearance showing the power of love !",
    cta: "Explore More",
    image: `${IMG}/dom-fou-YRMWVcdyhmI-unsplash-1024x768.jpg`,
  },
  admission: {
    lead: "Admissions Open | Medical, Health Sciences, Technology, Law & More",
    title: "Find Your Perfect Course",
    subtitle: "Explore undergraduate, postgraduate, doctoral, and professional programs across multiple schools.",
    formTitle: "Admission Now",
  },
  footer: {
    linksTitle: "Quick Link",
    contactTitle: "Contact Info",
    copyright: `Copyright © ${new Date().getFullYear()} Joy University | Developed By Reetarani Samal`,
  },
};
