import Button from "../common/Button.jsx";
import { siteContent } from "../../data/siteContent.js";
import "./WhyJoy.css";

export default function WhyJoy() {
  const { title, paragraphs, cta, image } = siteContent.why;
  return (
    <section className="section">
      <div className="container why">
        <div className="why__text">
          <h2>{title}</h2>
          {paragraphs.map((text, i) => <p key={i}>{text}</p>)}
          <Button to="/about-us" variant="secondary">{cta}</Button>
        </div>
        <div className="why__media"><img src={image} alt="" loading="lazy" /></div>
      </div>
    </section>
  );
}