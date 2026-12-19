import Button from "../common/Button.jsx";
import { siteContent } from "../../data/siteContent.js";
import "./Hero.css";

export default function Hero() {
  const { title, subtitle, cta, image } = siteContent.hero;
  return (
    <section className="hero">
      {/* A real <img> (not a CSS background) lets the browser load the hero photo first */}
      <img className="hero__image" src={image} alt="" fetchPriority="high" decoding="async" />
      <div className="hero__overlay" />
      <div className="container hero__content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <div className="hero__actions">
          <Button href="#apply" variant="light" size="lg">{cta}</Button>
        </div>
      </div>
    </section>
  );
}