import SectionHeader from "../common/SectionHeader.jsx";
import Card from "../common/Card.jsx";
import { comingSoon } from "../../data/programs.js";
import { siteContent } from "../../data/siteContent.js";
import "./ProgramsGrid.css";

export default function ComingSoon() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader title={siteContent.comingSoonTitle} />
        <div className="programs__grid">
          {comingSoon.map(({ title, Icon }) => (
            <Card key={title} as="article" className="program-card program-card--soon">
              <span className="program-card__icon"><Icon size={24} aria-hidden="true" /></span>
              <h3 className="program-card__title">{title}</h3>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
