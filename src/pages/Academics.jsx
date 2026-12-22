import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Card from "../components/common/Card.jsx";
import AdmissionSection from "../components/admission/AdmissionSection.jsx";
import { academicsIntro, schoolGroups, usefulResources } from "../data/programs.js";
import "./Academics.css";

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const pad = (n) => String(n).padStart(2, "0");

// "/fee-structure" -> router link. "#" -> a link that does nothing yet (it doesn't jump to the top).
function SmartLink({ to, children, ...rest }) {
  if (to.startsWith("/")) return <Link to={to} {...rest}>{children}</Link>;
  return <a href={to} onClick={to === "#" ? (e) => e.preventDefault() : undefined} {...rest}>{children}</a>;
}

// Title band (the sunrise motif from the homepage hero, in miniature)
function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="page-header">
      <div className="container">
        <p className="page-header__eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}

// Sticky bar that jumps to each group of schools
function GroupNav() {
  return (
    <nav className="group-nav" aria-label={academicsIntro.title}>
      <div className="container">
        <ul>
          {schoolGroups.map((g) => (
            <li key={g.title}><a href={`#${slugify(g.title)}`}>{g.title}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function SchoolCard({ school, index }) {
  const { name, tag, curriculum, faculty } = school;
  return (
    <Card as="article" interactive className="school-card">
      <div className="school-card__top">
        <span className="school-card__number" aria-hidden="true">{pad(index)}</span>
        <span className="school-card__tag">{tag}</span>
      </div>
      <h3>{name}</h3>
      <div className="school-card__links">
        {curriculum && (
          <SmartLink to={curriculum} aria-label={`Curriculum, ${name}`}>Curriculum <ArrowRight size={16} aria-hidden="true" /></SmartLink>
        )}
        {faculty && (
          <SmartLink to={faculty} aria-label={`Teaching Faculty, ${name}`}>Teaching Faculty <ArrowRight size={16} aria-hidden="true" /></SmartLink>
        )}
      </div>
    </Card>
  );
}

function SchoolGroup({ group, tinted }) {
  const { number, kicker, title, description, schools } = group;
  return (
    <section id={slugify(title)} className={`section group ${tinted ? "section--surface" : ""}`}>
      <div className="container">
        <header className="group__header">
          <span className="group__number" aria-hidden="true">{number}</span>
          <div>
            <p className="group__kicker">{kicker}</p>
            <h2>{title}</h2>
            {description && <p className="group__description">{description}</p>}
          </div>
        </header>
        <ol className="group__grid">
          {schools.map((s, i) => <li key={s.name}><SchoolCard school={s} index={i + 1} /></li>)}
        </ol>
      </div>
    </section>
  );
}

function ResourceLinks() {
  const { kicker, title, items } = usefulResources;
  return (
    <section className="section resources">
      <div className="container">
        <p className="resources__kicker">{kicker}</p>
        <h2>{title}</h2>
        <ol className="resources__grid">
          {items.map((item, i) => (
            <li key={item.title}>
              <SmartLink to={item.to} className="resource">
                <span className="resource__number" aria-hidden="true">{pad(i + 1)}</span>
                <span className="resource__title">{item.title}</span>
                <span className="resource__text">{item.text}</span>
                <ArrowRight className="resource__arrow" size={20} aria-hidden="true" />
              </SmartLink>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Academics() {
  // Browser tab title for this page; restored when you leave it
  useEffect(() => {
    const previous = document.title;
    document.title = "Academics | Joy University";
    return () => { document.title = previous; };
  }, []);

  return (
    <>
      <PageHeader {...academicsIntro} />
      <GroupNav />
      {schoolGroups.map((group, i) => <SchoolGroup key={group.title} group={group} tinted={i % 2 === 1} />)}
      <ResourceLinks />
      <AdmissionSection />
    </>
  );
}