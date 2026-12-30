import { Link } from "react-router-dom";
import CopyEmail from "./CopyEmail.jsx";
import { ArrowIcon } from "./soft.jsx";
import { openContact } from "../lib/contact.js";
import { trackEvent } from "../lib/analytics.js";
import { SOCIAL_LINKS as LINKS } from "../data/social.js";


/** The closing "Tuongee" footer shared by the home page and the case studies; a cluster of cowries sits in the bottom-right corner. */
export default function Tuongee({
  title = "Tuongee. Let's talk.",
  lede = "Hiring for product design or design engineering? I'd love to hear from you.",
  location = "footer",
  next,
  compact = false,
  tone,
}) {
  return (
    <footer id="contact" className={`tuongee ${compact ? "tuongee--compact" : ""} ${tone ? `tuongee--${tone}` : ""}`} aria-labelledby="contact-title">
      <div className="tuongee__inner">
        <h2 id="contact-title">{title}</h2>
        <p>{lede}</p>
        <ul className="tuongee__links">
          <li>
            <a href="#contact" onClick={(event) => openContact(event, location)}>
              Send a message <ArrowIcon />
            </a>
          </li>
          <li>
            <CopyEmail location={location} />
          </li>
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("contact_link_click", { contact_method: link.method, link_location: location })}
              >
                {link.label} <ArrowIcon />
              </a>
            </li>
          ))}
        </ul>
        {next && (
          <Link to={next.href} className="tuongee__next">
            Next: the {next.name} case study <ArrowIcon />
          </Link>
        )}
        <p className="tuongee__small">Rachel Kenyani, Product Designer. Nairobi, open to remote and relocation.</p>
        <p className="tuongee__copy">
          <small>© {new Date().getFullYear()} Rachel Kenyani. All rights reserved.</small>
          <Link to="/privacy" className="tuongee__privacy">
            Privacy
          </Link>
        </p>
      </div>
      <div className="tuongee__cowries" aria-hidden="true">
        <img className="tuongee__cowrie tuongee__cowrie--big" src="/art/cowries.svg" alt="" />
        <img className="tuongee__cowrie tuongee__cowrie--mid" src="/art/cowries.svg" alt="" />
        <img className="tuongee__cowrie tuongee__cowrie--small" src="/art/cowries.svg" alt="" />
      </div>
    </footer>
  );
}
