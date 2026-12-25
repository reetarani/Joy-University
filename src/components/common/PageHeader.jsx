import "./PageHeader.css";

export default function PageHeader({ eyebrow, title, children }) {
  return (
    <section className="title-band">
      <div className="container">
        {eyebrow && <p className="title-band__eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}