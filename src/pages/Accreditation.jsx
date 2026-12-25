import AdmissionSection from "../components/admission/AdmissionSection.jsx";
import usePageTitle from "../hooks/usePageTitle.js";
import { accreditation } from "../data/accreditation.js";
import "./Academics.css"; // reuses the .page-header title band
import "./Accreditation.css";

export default function Accreditation() {
  const { title, groups, images, paragraphs, closing } = accreditation;
  usePageTitle("Accreditation Statement");

  return (
    <>
      <section className="page-header">
        <div className="container"><h1>{title}</h1></div>
      </section>

      <section className="section">
        <div className="container accred__groups">
          {groups.map((g) => (
            <div key={g.title}>
              <h2>{g.title}</h2>
              <ul>
                {g.items.map((i) => (
                  <li key={i.mark}>
                    <span className="accred__mark" aria-hidden="true">{i.mark}</span>
                    <div>
                      <h3>{i.name}</h3>
                      {i.note && <p>{i.note}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--surface">
        <div className="container accred__body">
          <div className="accred__images">
            {images.map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
          </div>
          {paragraphs.map((p) => <p key={p.slice(-40)}>{p}</p>)}
          <p className="accred__closing">{closing}</p>
        </div>
      </section>

      <AdmissionSection />
    </>
  );
}
