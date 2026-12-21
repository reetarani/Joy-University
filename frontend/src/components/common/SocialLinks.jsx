import { siteContent } from "../../data/siteContent.js";
import "./SocialLinks.css";

export default function SocialLinks({ className = "" }) {
  return (
    <ul className={`social ${className}`}>
      {siteContent.social.map(({ label, href, Icon }) => (
        <li key={label}><a href={href} aria-label={label}><Icon /></a></li>
      ))}
    </ul>
  );
}
