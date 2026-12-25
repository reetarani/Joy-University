import Card from "../components/common/Card.jsx";
import AdmissionSection from "../components/admission/AdmissionSection.jsx";
import usePageTitle from "../hooks/usePageTitle.js";
import { curriculum } from "../data/curriculum.js";
import "./Academics.css"; // the .page-header title band
import "./CurriculumStatement.css";

// Turns **bold** in the data file into <strong>
const rich = (text) => text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

export default function CurriculumStatement() {
  const { tab, eyebrow, title, intro, sections } = curriculum;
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
        <section key={`${s.eyebrow}-${s.title}`} className={`section ${i % 2 ? "section--surface" : ""}`}>
          <div className="container">
            <p className="curriculum-page-eyebrow">{s.eyebrow}</p>
            <h2>{s.title}</h2>
            {s.text?.map((t) => <p key={t} className="curriculum-page-text">{rich(t)}</p>)}
            {s.cards && (
              <ul className="curriculum-page-grid">
                {s.cards.map(([marker, name, text]) => (
                  <li key={name}>
                    <Card as="article" interactive className="curriculum-page-card">
                      <span className="curriculum-page-marker">{marker}</span>
                      <h3>{name}</h3>
                      {text && <p>{rich(text)}</p>}
                    </Card>
                  </li>
                ))}
              </ul>
            )}
            {s.after?.map((t) => <p key={t} className="curriculum-page-text">{rich(t)}</p>)}
          </div>
        </section>
      ))}

      <AdmissionSection />
    </>
  );
}