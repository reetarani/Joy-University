import Button from "../common/Button.jsx";
import { siteContent } from "../../data/siteContent.js";
import "./DiscoverSection.css";

export default function DiscoverSection() {
  const { title, text, cta, image } = siteContent.discover;
  return (
    <section className="section section--surface">
      <div className="container discover discover--reverse">
        <div className="discover__media"><img src={image} alt="" loading="lazy" /></div>
        <div className="discover__text">
          <h2>{title}</h2>
          <p>{text}</p>
          <Button to="/discover" variant="secondary">{cta}</Button>
        </div>
      </div>
    </section>
  );
}
