import { Mail, Phone } from "lucide-react";
import SocialLinks from "../common/SocialLinks.jsx";
import { siteContent } from "../../data/siteContent.js";
import "./TopBar.css";

export default function TopBar() {
  const { email, phone } = siteContent.contact;
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__contact">
          <a href={`mailto:${email}`}><Mail size={14} aria-hidden="true" /> {email}</a>
          <a href={`tel:${phone.replace(/\s/g, "")}`}><Phone size={14} aria-hidden="true" /> {phone}</a>
        </div>
        <SocialLinks className="topbar__social" />
      </div>
    </div>
  );
}