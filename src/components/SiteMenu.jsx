import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "../lib/motion.js";
import { CV_PATH } from "./soft.jsx";
import { openCv } from "../lib/cv.js";
import { openContact } from "../lib/contact.js";
import AccessibilityPanel from "./AccessibilityPanel.jsx";
import ThemeButton from "./ThemeButton.jsx";
import { SOCIAL_LINKS as LINKS } from "../data/social.js";

const MotionDiv = motion.div;
const MotionLi = motion.li;

/** The site bar: name on the left, a Menu button on the right that opens a full-screen list of links. */
export default function SiteMenu({ links, current, fixed = false }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    panelRef.current?.querySelector("a")?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (event.key === "Tab" && panelRef.current) {
        const items = [...panelRef.current.querySelectorAll("a, button")];
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  // On desktop the bar shows Work and About directly; the full menu is for phones.
  const primaryLinks = [
    { label: "Work", hash: "#work" },
    { label: "About", hash: "#about" },
  ].map(({ label, hash }) => ({ label, href: links.find((link) => link.href.endsWith(hash))?.href ?? `/${hash}` }));

  return (
    <nav
      className={`karibu__nav ${fixed ? "karibu__nav--fixed" : ""}`}
      aria-label="Main"
    >
      <Link to="/" className="karibu__mark">
        Rachel Kenyani
      </Link>
      <div className="nav-actions">
        <ul className="nav-links">
          {primaryLinks.map((link) => (
            <li key={link.label}>
              {link.href.startsWith("/") ? (
                <Link className="nav-resume" to={link.href}>
                  {link.label}
                </Link>
              ) : (
                <a className="nav-resume" href={link.href}>
                  {link.label}
                </a>
              )}
            </li>
          ))}
          <li>
            <a className="nav-resume" href={CV_PATH} onClick={(event) => openCv(event, "nav")}>
              Resume
            </a>
          </li>
          <li>
            <a className="nav-resume" href="#contact" onClick={(event) => openContact(event, "nav")}>
              Contact
            </a>
          </li>
        </ul>
        <ThemeButton />
        <AccessibilityPanel />
        <button
          ref={buttonRef}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
        >
          <span>Menu</span>
          <span className="menu-btn__icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      {createPortal(
        <AnimatePresence>
          {open && (
            <MotionDiv
              id="site-menu"
              ref={panelRef}
              className="menu"
              initial={
                reduce
                  ? { opacity: 0 }
                  : { clipPath: "circle(0% at calc(100% - 80px) 48px)" }
              }
              animate={
                reduce
                  ? { opacity: 1 }
                  : { clipPath: "circle(150% at calc(100% - 80px) 48px)" }
              }
              exit={
                reduce
                  ? { opacity: 0 }
                  : { clipPath: "circle(0% at calc(100% - 80px) 48px)" }
              }
              transition={{
                duration: reduce ? 0.2 : 0.7,
                ease: [0.76, 0, 0.24, 1],
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
            >
              <div className="menu__strands" aria-hidden="true">
                {[1, 2, 3, 4].map((strand) => (
                  <span
                    key={strand}
                    className={`menu__strand menu__strand--${strand}`}
                  >
                    <img src="/art/cowries.svg" alt="" />
                  </span>
                ))}
              </div>
              <div className="menu__bar">
                <Link to="/" className="karibu__mark" onClick={close}>
                  Rachel Kenyani
                </Link>
                <div className="nav-actions">
                  <ThemeButton />
                  <button
                    type="button"
                    className="menu-btn"
                    onClick={() => {
                      close();
                      buttonRef.current?.focus();
                    }}
                  >
                    <span>Close</span>
                    <span className="menu-btn__icon is-open" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                  </button>
                </div>
              </div>
              <ul className="menu__links">
                {links.map((link, index) => (
                  <MotionLi
                    key={link.href}
                    initial={reduce ? false : { y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.25 + index * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {link.href.startsWith("/") ? (
                      <Link
                        to={link.href}
                        onClick={close}
                        aria-current={current && link.key === current ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} onClick={close}>
                        {link.label}
                      </a>
                    )}
                  </MotionLi>
                ))}
              </ul>
              <ul className="menu__extra">
                <li>
                  <a
                    href={CV_PATH}
                    onClick={(event) => {
                      close();
                      openCv(event, "menu");
                    }}
                  >
                    Resume
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(event) => {
                      close();
                      openContact(event, "menu");
                    }}
                  >
                    Contact Me
                  </a>
                </li>
                {LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </MotionDiv>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </nav>
  );
}
