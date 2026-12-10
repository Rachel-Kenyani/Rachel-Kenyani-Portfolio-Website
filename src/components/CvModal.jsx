import { useEffect, useRef } from "react";

import { CV_PATH } from "./soft.jsx";
import { trackEvent } from "../lib/analytics.js";
import { CV_OPEN_EVENT as OPEN_EVENT } from "../lib/cv.js";

const CV_IMAGE = "/media/cv/cv.webp";
/** The CV PDF exactly as it is, shown on a paper sheet in a modal dialog. Mounted once in Root. */
export default function CvModal() {
  const dialogRef = useRef(null);

  useEffect(() => {
    const open = () => dialogRef.current?.showModal();
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className="cv-modal"
      aria-labelledby="cv-modal-title"
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
    >
      <div className="cv-modal__inner">
        <header className="cv-modal__bar">
          <h2 id="cv-modal-title">My Curriculum Vitae</h2>
          <div className="cv-modal__actions">
            <a
              className="btn btn--primary"
              href={CV_PATH}
              download="Rachel Kenyani CV.pdf"
              onClick={() => trackEvent("resume_click", { file_name: "Rachel Kenyani CV.pdf", link_location: "cv_modal_download" })}
            >
              Download PDF
            </a>
            <a className="btn btn--soft" href={CV_PATH} target="_blank" rel="noreferrer">
              Open full size
            </a>
            <button type="button" className="cv-modal__close" onClick={close} aria-label="Close CV">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </header>
        <div className="cv-modal__sheet">
          <img
            src={CV_IMAGE}
            width="2400"
            height="3397"
            loading="lazy"
            alt="Rachel Kenyani's one-page CV. Use Download PDF or Open full size for selectable, screen-reader friendly text."
          />
        </div>
      </div>
    </dialog>
  );
}
