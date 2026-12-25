import AdmissionSection from "../components/admission/AdmissionSection.jsx";
import usePageTitle from "../hooks/usePageTitle.js";
import { fees } from "../data/feeStructure.js";
import "./Academics.css"; // the .page-header title band
import "./FeeStructure.css";

function Table({ caption, head, rows }) {
  return (
    <div className="fee-page-scroll">
      <table className="fee-page-table">
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join()}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function FeeStructure() {
  const { tab, eyebrow, title, intro, intakes, groups, eligibility, phdFees, payment } = fees;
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

      <section className="section">
        <div className="container">
          <p className="fee-page-eyebrow">SESSIONS</p>
          <h2>Academic Intakes</h2>
          <ul className="fee-page-list">
            {intakes.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      </section>

      {groups.map((g, i) => (
        <section key={g.title} className={`section ${i % 2 ? "" : "section--surface"}`}>
          <div className="container">
            <p className="fee-page-eyebrow">{g.eyebrow}</p>
            <h2>{g.title}</h2>
            <div className="fee-page-grid">
              {g.schools.map((s) => (
                <Table key={s.name} caption={s.name} head={["Program", "Fee (US$)", "OTP (US$)"]} rows={s.rows} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {[eligibility, phdFees].map((t, i) => (
        <section key={t.title} className={`section ${i ? "" : "section--surface"}`}>
          <div className="container">
            <p className="fee-page-eyebrow">{t.eyebrow}</p>
            <h2>{t.title}</h2>
            <p>{t.text}</p>
            <Table head={t.head} rows={t.rows} />
          </div>
        </section>
      ))}

      <section className="section section--surface">
        <div className="container">
          <h2>{payment.title}</h2>
          <p>{payment.text}</p>
          <ul className="fee-page-list">
            {payment.installments.map(([percent, label]) => (
              <li key={label}><strong>{percent}</strong> {label}</li>
            ))}
          </ul>
          <p>{payment.note}</p>
        </div>
      </section>

      <AdmissionSection />
    </>
  );
}