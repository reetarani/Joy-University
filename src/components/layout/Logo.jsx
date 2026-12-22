import { Link } from "react-router-dom";
import { siteContent } from "../../data/siteContent.js";
import "./Logo.css";

export default function Logo({ light }) {
  return (
    <Link to="/" className={`logo ${light ? "logo--light" : ""}`}>
      <img
        src={light ? "/logo-light.png" : "/logo.png"}
        alt={siteContent.name}
        className="logo__img"
      />
    </Link>
  );
}