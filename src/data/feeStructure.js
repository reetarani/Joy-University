// "Program|Fee|OTP;..." -> rows
const rows = (text) => text.split(";").map((r) => r.split("|"));
const school = (name, text) => ({ name, rows: rows(text) });

export const fees = {
  tab: "Fee Structure",
  eyebrow: "PROSPECTUS FOR INTERNATIONAL STUDENTS",
  title: "Fee Structure & Eligibility",
  intro: ["Bachelor, Master & PhD Programs", "NVAO ACCREDITED"],
  intakes: ["SPRING (JANUARY)", "SUMMER (MAY)", "FALL (SEPTEMBER)"],
  groups: [
    {
      eyebrow: "HEALTH SCIENCES",
      title: "Medicine, Dentistry, Nursing & Allied Health",
      schools: [
        school("School of Medicine", "MD|75,900|71,100;MBBS|67,100|61,000;MD-PhD Basic Sc|30,000|27,000;MD-PhD Clinical Sc|99,000|96,000;MS-PhD Clinical Sc|95,000|90,000;PAassociate|19,800|17,200;PAbachelor|46,200|44,800;PAmaster|33,000|28,200;PAmaster-acc|19,800|17,200;MHA|29,700|27,300;MHAacc|16,500|13,500;DO Bridge to MD|46,100|42,900;MLTasso|19,800|17,200;BMLS|46,200|42,800;MMLS|29,700|27,300;MMLS-acc|16,500|13,500;MBS Specialites|31,000|27,000"),
        school("School of Dentistry", "DDS (US Channel)|59,200|52,200;BDS (UK Channel)|50,600|44,400;MSD-PhD|39,600|35,800"),
        school("School of Nursing", "ASN|13,200|11,100;BSN|33,000|27,100;MSN|29,700|27,300;MSNacc|16,500|13,500;CNentry level|9,900|8,800;CNpg|16,500|14,800"),
        school("School of Pharmacy", "Pharm D|46,200|42,800;Mpharm|26,400|23,600;Mpharm-acc|16,500|13,500"),
        school("School of PhysiocalTtherapy", "APT|19,800|17,200;BPT|46,200|42,800;MPT|26,400|23,600;MPTacc|16,500|13,500;Sport Medicine|26,400|23,600;Sport Medicine-acc|16,500|13,500"),
        school("School of Speech and Hearing", "AST|19,800|17,200;BST|46,200|42,800;MST|26,400|23,600;MSTacc|16,500|13,500"),
        school("School of Occupational Therapy", "AOT|19,800|17,200;BOT|46,200|42,800;MOT|26,400|23,600;MOTacc|16,500|13,500"),
        school("School of Rehab Medicine", "ARM|19,800|17,200;BRM|46,200|42,800;MRM|26,400|23,600;MRMacc|16,500|13,500"),
        school("School of Public Health", "MPH|26,400|23,600;MPH-epi|16,500|13,500"),
      ],
    },
    {
      eyebrow: "ENGINEERING & TECHNOLOGY",
      title: "Computer Sciences & Engineering",
      schools: [
        school("School of Computer Sciences", "ACA|19,800|17,200;BCA|33,000|30,000;MCA|26,400|23,600;MCA-acc|16,500|13,500;B Tech|46,200|42,800;M Tech|26,400|23,600;M Tech-acc|16,500|13,500;M Tech-PhD|42,900|40,100;CCA|13,200|11,800"),
        ...["Aeronautics", "Automobile", "Mechanical"].map((branch) =>
          school(`School of Engineering (${branch})`, "A Tech|26,400|23,600;B Tech|59,400|54,600;M Tech|36,300|33,700;M Tech-acc|19,800|17,200;M Tech-PhD|51,000|41,000")),
      ],
    },
    {
      eyebrow: "SCIENCE & AGRICULTURE",
      title: "Science Programs",
      schools: [
        school("School of Agriculture Science", "AAS|19,800|17,200;B TechAgr|46,200|42,800;M TechAgr|23,100|19,900;M Tech-acc|13,200|11,800"),
        school("School of Geological Sciences", "AGS|9,700|7,300;BGS|29,700|27,300;MGS|33,000|33,000;MGS-acc|19,800|17,200"),
        school("School of Science — Physics", "ASP|19,800|17,200;BSP|29,700|27,300;MSP|33,000|30,000;MSP-acc|19,800|17,200"),
        school("School of Science — Chemistry", "ASC|19,800|17,200;BSC|29,700|27,300;MSC|33,000|30,000;MSC-acc|19,800|17,200"),
        school("School of Science — Mathematics", "ASM|19,800|17,200;BSM|29,700|27,300;MSM|33,000|30,000;MSM-acc|19,800|17,200"),
        school("School of Science — Life Science", "ASL|19,800|17,200;BSL|29,700|27,300;MSL|33,000|30,000;MSL-acc|19,800|17,200"),
      ],
    },
    {
      eyebrow: "HUMANITIES & PROFESSIONAL STUDIES",
      title: "Academic Programs",
      schools: [
        school("School of Hotel Management", "A HM|13,200|11,800;B HM|33,000|30,000;M HM|19,800|17,200;M HM-acc|13,200|11,800;CC one year|13,200|11,800;CC one semester|9,900|7,100"),
        school("School of Law", "LLA|132,000|11,800;LLB|33,000|30,000;LLM|26,400|23,600;LLMacc|13,200|11,800"),
        school("School of Language — Santhali", "AAS|23,000|21,000;BAS|23,000|21,000;MAS|19,800|17,200;MAS-acc|13,200|11,800"),
        school("School of Anthropology", "ASA|19,800|17,200;BSA|29,700|27,300;MAA|33,000|30,000;MAA-acc|19,800|17,200"),
        school("School of Education", "CTT|9,900|8,100;B Edin|666|555;M Edus|19,800|17,200;M Edin|1,800|1,200"),
        school("School of Economics", "AEcon|19,800|17,200;BEcon|29,700|27,300;MEcon|29,700|27,300;Mecon-acc|19,600|17,200"),
        school("School of Business Administration", "BBA|29,700|27,300;BBA-hons|39,600|37,400;MBA|33,000|30,200;MBA-acc|19,800|17,200"),
        school("School of Journalism", "AMM&J|19,800|17,200;BMM&J|29,800|27,300;MMM&J|33,000|30,000;MMM&J-acc|19,800|17,200"),
        school("School of Music & Fine Art", "AA|19,800|17,200;BA|29,800|27,200;MA|33,000|30,000;MFD-acc|19,800|17,200"),
        school("School of Fashion Design", "AFD|19,800|17,200;BFD|29,700|27,300;MFD|33,000|30,000;MAacc|13,200|11,800"),
        school("School of Oceanography & Marine Life", "AMB&O|19,800|17,200;BMB&O|29,700|27,300;MMB&O|33,000|30,000;MMB&O-acc|19,800|17,200"),
        school("School of Humanities — History", "AAH|19,800|17,300;BAH|29,700|27,300;MAH|33,000|30,000;MAH-acc|19,800|17,200"),
        school("School of Humanities — Geography", "AAG|19,800|17,300;BAG|29,700|27,300;MAG|33,000|30,000;MAG-acc|19,800|17,200"),
        school("School of Humanities — Political Science", "APS|19,800|17,300;BPS|29,700|27,300;MPS|33,000|30,000;MPS-acc|19,800|17,200"),
        school("School of Humanities — Sociology", "AAS|13,200|11,800;BAS|23,100|19,900;MAS|19,800|17,200;MASacc|13,200|11,800"),
      ],
    },
  ],
  eligibility: {
    eyebrow: "DOCTOR OF PHILOSOPHY",
    title: "PhD Eligibility Criteria",
    text: "Eligibility requirements for the 3 Year and 5 Year PhD programs.",
    head: ["School", "PhD Program", "3 Year Program", "5 Year Program"],
    rows: rows("School of Medicine|PhD in Medicine|MD/MS|MBBS/MD or Equavent;School of Dentistry|PhD in Dentistry|MDS or Eqvalent|DDS or Equavalent;School of Nursing|PhD in Nursing|MSN or Equavalent|BSN or Equalent;School of Pharmacy|PhD in Pharmacy|M Pharm or Equavalent|B Pharm or Equavalent;School of PhysiocalTtherapy|PhD in PT|MSPT or Equavalent|BSPT or Equavalent;School of Speech and Hearing|PhD in S&H|MS S&H or Equalent|BS S&H or Equavalent;School of Occupational Therapy|PhD in OT|MS OT or Equavalent|BS OT or Equavalent;School of Rehabilitation Med|PhD in RM|MS RM or Equavent|BS RM or Equavalent;School of Public Health|PhD in Public Health|MPH or Equavalent|BPH or Equavalent;School of Medicine|PhD in Lab Sc|MLS or Equavalent|BLAS or Equavalent;School of Computer Sciences|PhD in CS|MCA, M Tech or Eqv|BCA or B Tech or Eqv;School of Engineering|PhD in Aer|M Tech or Eqv|B Tech or Eqv;School of Engineering|PhD in Aut|M Tech or Eqv|B Tech or Eqv;School of Engineering|PhD in Mec|M Tech or Eqv|B Tech or Eqv;School of Education|PhD in Education|M Ed or Equavent|B Ed or Equavalent;School of Agriculture|PhD in Agriculture|M TechAgr or Eqv|B TechAgr or Eqv;School of Social Sciences|PhD in Clin Psychology|MCP or Equavalent|BCP or Equavalent;School of Anthropology|PhD in Ant|MA or Equavalent|BA or Equavalent;School of Geological Sciences|PhD in GS|MGS or Equavalent|BGS or Equavalent;School of Hotel Management|PhD in HM|MS HM or Equavalent|BS HM or Equavalent;School of Law|PhD in Law|LLM or Equavalent|LLB or Equavalent;School of Humanities|PhD in Socioloy|MA or Equavalent|BA or Equavalent;School of Language|PhD in Santhali|MA or Equavalent|BA or Equavalent;School of Business Adm|PhD in BA|MBA or Equavalent|BBA or Equavalent;School of Fashion Design|PhD in FD|MFD or Equavalent|BFD or Equavalent;School of Journalism|PhD in Journalism|MMM&J or Equavalent|BMM&J or Equavalent;School of Music & Fine Art|PhD in M & FA|MA or Equavalent|BA or Equavalent;School of Oceanography & ML|PhD in O & ML|MMB&0 or Equavalent|BMB&0 or Equavalent"),
  },
  phdFees: {
    eyebrow: "DOCTOR OF PHILOSOPHY",
    title: "PhD Fee Structure",
    text: "Fee for specialities by Graduate Entry and Master Entry.",
    head: ["School", "PhD Speciality", "Graduate Entry (US$)", "Master Entry (US$)"],
    rows: rows("School of Medicine|PhD in Medicine|81,500|61,500;School of Medicine|PhD in Master Level Basic Sc|51,000|31,000;School of Medicine|PhD in Lab Medicine|41,000|31,000;School of Dentistry|PhD in Dentistry|71,000|41,000;School of Nursing|PhD in Nursing|51,000|31,000;School of Pharmacy|PhD in Pharmacy|51,000|31,000;School of PhysiocalTtherapy|PhD in Physical Therapy|51,000|31,000;School of Speech and Hearing|PhD in Speech Therapy|51,000|31,000;School of Occupational Therapy|PhD Occu Therapy|51,000|31,000;School of Rehabilitation Medicine|PhD Rehabi Med|51,000|31,000;School of Public Health|PhD in Public Health|61,000|41,000;School of Computer Sciences|PhD in Computer Sci|81,000|61,000;School of Education|PhD in Education|51,000|31,000;School of Agriculture|PhD in Agriculture|51,000|31,000;School of Engineering|PhD in Eng Specialities|61,000|41,000;School of Social Sciences|PhD in Clinical Psychology|51,000|41,000;School of Hotel Management|PhD in Hotel Mgt|51,000|31,000;School of Law|PhD in Law|51,000|31,000;School of Geological Sciences|PhD is GS|51,000|31,000;School of Anthropology|PhD in Anthroplogy|51,000|36,500;School of Humanities|PhD in Socioloy|51,000|31,000;School of Language|PhD in Santhali|51,000|31,000;School of Business Adm|PhD in Business Adm|61,000|41,000;School of Fashion Design|PhD in Fashion Design|71,000|41,000;School of Journalism|PhD in Journalism|51,000|41,000;School of Music & Fine Art|PhD in Music & Fine Art|51,000|31,000;School of Oceanography & Marine Life|PhD in Ocen|51,000|31,000"),
  },
  payment: {
    title: "Tuition Fee Payment",
    text: "Please note that the tuition fee must be paid in 3 installments:",
    installments: [["30%", "First Year Installment"], ["30%", "Second Year Installment"], ["40%", "Third Year Installment"]],
    note: "The installments must be paid before the commencement of the Post-Graduate Program.",
  },
};