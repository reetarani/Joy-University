import { Fragment } from "react";
import Button from "../common/Button.jsx";
import { siteContent } from "../../data/siteContent.js";
import "./Hero.css";

export default function Hero() {
  const { title, subtitle, cta, image } = siteContent.hero;
  return (
    <section className="hero">
      <img className="hero__image" src={image} alt="" fetchPriority="high" decoding="async" />
      <div className="hero__overlay" />
      <div className="container hero__content">
        {/* Each word slides up from behind a mask; screen readers read the full title from aria-label */}
        <h1 aria-label={title}>
          {title.split(" ").map((word, i) => (
            <Fragment key={i}>
              <span className="hero__word" aria-hidden="true"><span style={{ "--i": i }}>{word}</span></span>{" "}
            </Fragment>
          ))}
        </h1>
        <p>{subtitle}</p>
        <div className="hero__actions">
          <Button href="#apply" variant="light" size="lg">{cta}</Button>
        </div>
      </div>
    </section>
  );
}