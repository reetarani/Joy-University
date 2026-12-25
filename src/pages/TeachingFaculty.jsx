import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import AdmissionSection from "../components/admission/AdmissionSection.jsx";
import Card from "../components/common/Card.jsx";
import SectionHeader from "../components/common/SectionHeader.jsx";
import usePageTitle from "../hooks/usePageTitle.js";
import { teachingFaculty } from "../data/teachingFaculty.js";
import "./Academics.css"; // same title band as the other pages
import "./TeachingFaculty.css";

export default function TeachingFaculty() {
  const { title, photo, members } = teachingFaculty;
  const [params] = useSearchParams();
  const selected = params.get("school"); // null means show every school
  const [person, setPerson] = useState(null);
  const dialogRef = useRef(null);
  usePageTitle(title);

  useEffect(() => {
    if (person) dialogRef.current.showModal();
  }, [person]);

  const people = members.map((row) => {
    const [name, role, school] = row.split("|");
    return { name, role, school };
  });
  const schools = selected ? [selected] : [...new Set(people.map((p) => p.school))];

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="page-header__eyebrow">ACADEMICS</p>
          <h1>{title}</h1>
          <p>{selected ?? "Faculty by school"}</p>
        </div>
      </section>

      {schools.map((school, index) => {
        const list = people.filter((p) => p.school === school);
        return (
          <section key={school} className={`section ${index % 2 ? "section--surface" : ""}`}>
            <div className="container">
              <SectionHeader title={school} />
              {list.length === 0 && <p>Faculty details coming soon.</p>}
              <ul className="faculty-page__grid">
                {list.map((m) => (
                  <li key={m.name}>
                    <Card interactive className="faculty-page__card">
                      <img src={photo} alt={m.name} loading="lazy" />
                      <h3>{m.name}</h3>
                      <p>{m.role}</p>
                      <button type="button" onClick={() => setPerson(m)}>More Info</button>
                    </Card>
                  </li>
                ))}
              </ul>
              {selected && <p className="faculty-page__all"><Link to="/teaching-faculty">View all faculty</Link></p>}
            </div>
          </section>
        );
      })}

      <dialog ref={dialogRef} className="faculty-page__dialog" onClose={() => setPerson(null)}>
        {person && (
          <>
            <img src={photo} alt="" />
            <h3>{person.name}</h3>
            <p>{person.role}</p>
            <p>Details coming soon.</p>
            <button type="button" onClick={() => dialogRef.current.close()}>Close</button>
          </>
        )}
      </dialog>

      <AdmissionSection />
    </>
  );
}