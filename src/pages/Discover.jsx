import Card from "../components/common/Card.jsx";
import Button from "../components/common/Button.jsx";
import AdmissionSection from "../components/admission/AdmissionSection.jsx";
import usePageTitle from "../hooks/usePageTitle.js";
import { discover } from "../data/discover.js";
import "./Academics.css"; // the .page-header title band
import "./Discover.css";

// Turns **bold** in the data file into <strong>
const rich = (text) => text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

function Links({ links }) {
  if (!links) return null;
  return (
    <div className="discover-page-buttons">
      {links.map(([label, href], i) => (
        <Button key={label} href={href} variant={i ? "secondary" : "primary"}>{label}</Button>
      ))}
    </div>
  );
}

export default function Discover() {
  const { tab, eyebrow, title, intro, links, sections } = discover;
  usePageTitle(tab);

  return (
    <>
      <section className="page-header discover-page-header">
        <div className="container">
          <p className="page-header__eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {intro.map((t) => <p key={t}>{t}</p>)}
          <Links links={links} />
        </div>
      </section>

      {sections.map((s, i) => (
        <section key={`${s.eyebrow}-${s.title}`} id={s.id} className={`section ${i % 2 ? "section--surface" : ""}`}>
          <div className="container">
            <p className="discover-page-eyebrow">{s.eyebrow}</p>
            <h2>{s.title}</h2>
            {s.text?.map((t) => <p key={t} className="discover-page-text">{rich(t)}</p>)}
            {s.cards && (
              <ul className="discover-page-grid">
                {s.cards.map(([marker, name, text]) => (
                  <li key={name}>
                    <Card as="article" interactive className="discover-page-card">
                      {marker && <span className="discover-page-marker">{marker}</span>}
                      <h3>{name}</h3>
                      {text && <p>{rich(text)}</p>}
                    </Card>
                  </li>
                ))}
              </ul>
            )}
            {s.after?.map((t) => <p key={t} className="discover-page-text">{rich(t)}</p>)}
            <Links links={s.links} />
          </div>
        </section>
      ))}

      <AdmissionSection />
    </>
  );
}
