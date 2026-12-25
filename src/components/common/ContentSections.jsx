import "./ContentSections.css";
import { Link } from "react-router-dom"

// Turns **words** into bold text
const rich = (text) => text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

export function Buttons({ links }) {
  if (!links) return null;
  return (
    <div className="content__buttons">
      {links.map(([label, href]) =>
        href.startsWith("/")
          ? <Link key={label} to={href}>{label}</Link>
          : <a key={label} href={href}>{label}</a>
      )}
    </div>
  );
}

export default function ContentSections({ sections }) {
  return sections.map((s, index) => (
    <section key={s.title} id={s.id} className={`section ${index % 2 ? "section--surface" : ""}`}>
      <div className="container">
        <div className="section__header">
          {s.eyebrow && <p className="content__eyebrow">{s.eyebrow}</p>}
          <h2>{s.title}</h2>
        </div>

        {s.text?.map((t) => <p key={t} className="content__text">{rich(t)}</p>)}

        {s.cards && (
          <ul className="content__cards">
            {s.cards.map(([badge, title, text], i) => (
              <li key={i}>
                {badge && <span className="content__badge">{badge}</span>}
                <h3>{title}</h3>
                {text && <p>{rich(text)}</p>}
              </li>
            ))}
          </ul>
        )}

        {s.after?.map((t) => <p key={t} className="content__text">{rich(t)}</p>)}
        <Buttons links={s.links} />
      </div>
    </section>
  ));
}