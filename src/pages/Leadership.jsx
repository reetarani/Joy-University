import { useEffect, useRef, useState } from "react";
import AdmissionSection from "../components/admission/AdmissionSection.jsx";
import Card from "../components/common/Card.jsx";
import SectionHeader from "../components/common/SectionHeader.jsx";
import usePageTitle from "../hooks/usePageTitle.js";
import { leadership } from "../data/leadership.js";
import "./Academics.css"; // same title band as the other pages
import "./Leadership.css";

export default function Leadership() {
  const { title, photo, intro, groups } = leadership;
  const [person, setPerson] = useState(null);
  const dialogRef = useRef(null);
  usePageTitle(title);

  useEffect(() => {
    if (person) dialogRef.current.showModal();
  }, [person]);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="page-header__eyebrow">ABOUT US</p>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </section>

      {groups.map((group, index) => (
        <section key={group.title} className={`section ${index % 2 ? "section--surface" : ""}`}>
          <div className="container">
            <SectionHeader title={group.title} />
            <ul className="leadership-page__grid">
              {group.members.map((row) => {
                const [name, role] = row.split("|");
                return (
                  <li key={name}>
                    <Card interactive className="leadership-page__card">
                      <img src={photo} alt={name} loading="lazy" />
                      <h3>{name}</h3>
                      <p>{role}</p>
                      <button type="button" onClick={() => setPerson({ name, role })}>More Info</button>
                    </Card>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}

      <dialog ref={dialogRef} className="leadership-page__dialog" onClose={() => setPerson(null)}>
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