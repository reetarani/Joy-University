import { Link } from "react-router-dom";
import logo from "../../assets/images/logo1.webp";
import logoWhite from "../../assets/images/logo2.webp";
import { siteContent } from "../../data/siteContent.js";
import "./Logo.css";

// Header uses the full-color logo; the footer (<Logo light />) uses the white version for the dark background.
export default function Logo({ light }) {
  return (
    <Link to="/" className={`logo ${light ? "logo--light" : ""}`}>
      <img src={light ? logoWhite : logo} alt={siteContent.name} width="742" height="223" decoding="async" />
    </Link>
  );
}