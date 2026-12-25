import AdmissionSection from "../components/admission/AdmissionSection.jsx";
import usePageTitle from "../hooks/usePageTitle.js";
import { aboutUs } from "../data/aboutUs.js";
import "./AboutUs.css";

export default function AboutUs() {
  const { title, image, story, team, motto, statements } = aboutUs;
  usePageTitle(title);

  return (
    <>
      <section className="about-page__header">
        <div className="container"><h1>{title}</h1></div>
      </section>

      <section className="section">
        <div className="container about-page__text">
          {story.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
        </div>
      </section>

      <section className="section section--surface">
        <div className="container about-page__split">
          <img src={image} alt="" loading="lazy" />
          <div className="about-page__text">
            {team.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            <p className="about-page__motto">{motto}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-page__statements">
          {statements.map((s) => (
            <div key={s.title} className="about-page__card">
              <div className="section__header"><h2>{s.title}</h2></div>
              <ul className="about-page__points">
                {s.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              {s.link && <a className="about-page__link" href={s.link}>Click here<span className="visually-hidden"> to read the {s.title}</span></a>}
            </div>
          ))}
        </div>
      </section>

      <AdmissionSection />
    </>
  );
}
