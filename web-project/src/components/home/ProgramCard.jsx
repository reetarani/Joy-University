import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Card from "../common/Card.jsx";
import "./ProgramsGrid.css";

export default function ProgramCard({ title, count, Icon, linkLabel }) {
  return (
    <Card as="article" interactive className="program-card">
      <span className="program-card__icon"><Icon size={24} aria-hidden="true" /></span>
      <h3 className="program-card__title">{title}</h3>
      <p className="program-card__count">{count} Programs</p>
      <Link to="/academics" className="program-card__link">{linkLabel} <ArrowRight size={16} aria-hidden="true" /></Link>
    </Card>
  );
}
