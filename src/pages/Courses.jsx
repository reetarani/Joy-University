import Card from "../components/common/Card.jsx";
import AdmissionSection from "../components/admission/AdmissionSection.jsx";
import usePageTitle from "../hooks/usePageTitle.js";
import { courses } from "../data/courses.js";
import "./Academics.css"; // the .page-header title band
import "./Courses.css";

export default function Courses() {
  const { tab, eyebrow, title, intro, sections } = courses;
  usePageTitle(tab);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="page-header__eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {intro.map((t) => <p key={t}>{t}</p>)}
        </div>
      </section>

      {sections.map((s, i) => (
        <section key={s.title} className={`section ${i % 2 ? "section--surface" : ""}`}>
          <div className="container">
            <span className="courses-page-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <p className="courses-page-eyebrow">{s.eyebrow}</p>
            <h2>{s.title}</h2>
            <ul className="courses-page-grid">
              {s.cards.map(([level, name, text]) => (
                <li key={name}>
                  <Card as="article" interactive className="courses-page-card">
                    <span className="courses-page-marker">{level}</span>
                    <h3>{name}</h3>
                    {text && <p>{text}</p>}
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <AdmissionSection />
    </>
  );
}
