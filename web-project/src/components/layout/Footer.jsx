import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo.jsx";
import SocialLinks from "../common/SocialLinks.jsx";
import { pages } from "../../data/navlinks.js";
import { siteContent } from "../../data/siteContent.js";
import "./Footer.css";

export default function Footer() {
  const { contact, footer } = siteContent;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Logo light />
            <SocialLinks className="footer__social" />
          </div>
          <div>
            <h3>{footer.linksTitle}</h3>
            <ul className="footer__links">
              {pages.map((p) => <li key={p.path}><Link to={p.path}>{p.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3>{footer.contactTitle}</h3>
            <p className="footer__contact-item"><MapPin aria-hidden="true" /> {contact.country}</p>
            <p className="footer__contact-item"><Mail aria-hidden="true" /> <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <p className="footer__contact-item"><Phone aria-hidden="true" /> <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></p>
          </div>
        </div>
        <p className="footer__bottom">{footer.copyright}</p>
      </div>
    </footer>
  );
}
