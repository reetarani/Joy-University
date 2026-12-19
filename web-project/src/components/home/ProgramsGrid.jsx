import SectionHeader from "../common/SectionHeader.jsx";
import ProgramCard from "./ProgramCard.jsx";
import { programs } from "../../data/programs.js";
import { siteContent } from "../../data/siteContent.js";
import "./ProgramsGrid.css";

export default function ProgramsGrid() {
  const { title, subtitle, link } = siteContent.programsSection;
  return (
    <section className="section section--surface">
      <div className="container">
        <SectionHeader title={title} subtitle={subtitle} />
        <div className="programs__grid">
          {programs.map((p) => <ProgramCard key={p.title} {...p} linkLabel={link} />)}
        </div>
      </div>
    </section>
  );
}