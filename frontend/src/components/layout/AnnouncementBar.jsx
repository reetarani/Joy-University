import { siteContent } from "../../data/siteContent.js";
import "./AnnouncementBar.css";

export default function AnnouncementBar() {
  return <div className="announcement"><p>{siteContent.announcement}</p></div>;
}
