import { useLocation } from "react-router-dom";
import { siteContent } from "../../data/siteContent.js";
import "./AnnouncementBar.css";

export default function AnnouncementBar() {
  const { pathname } = useLocation();
  const flash = pathname === "/";   // flashes on the home page only

  return (
    <div className={`announcement ${flash ? "announcement--flash" : ""}`}>
      <p>{siteContent.announcement}</p>
    </div>
  );
}
