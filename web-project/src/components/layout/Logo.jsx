import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { siteContent } from "../../data/siteContent.js";
import "./Logo.css";

// Swap the icon + text for <img src={logo} alt="Joy University" /> once you have the logo files.
export default function Logo({ light }) {
  return (
    <Link to="/" className={`logo ${light ? "logo--light" : ""}`}>
      <GraduationCap size={28} aria-hidden="true" />
      <span>{siteContent.name}</span>
    </Link>
  );
}
