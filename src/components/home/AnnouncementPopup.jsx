import { useEffect, useRef } from "react";
import { siteContent } from "../../data/siteContent.js";
import "./AnnouncementPopup.css";

// Stays dismissed while moving around the site; shows again after a page reload
let dismissed = false;

export default function AnnouncementPopup() {
  const ref = useRef(null);

  useEffect(() => {
    if (!dismissed) ref.current.showModal();
  }, []);

  return (
    <dialog ref={ref} className="flash" aria-labelledby="flash-text" onClose={() => { dismissed = true; }}>
      <div className="flash__inner">
        <p id="flash-text" className="flash__text">{siteContent.announcement}</p>
        <button type="button" className="flash__close" onClick={() => ref.current.close()}>
          Continue to website
        </button>
      </div>
    </dialog>
  );
}