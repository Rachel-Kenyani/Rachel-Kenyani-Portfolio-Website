import { useEffect, useId, useRef, useState } from "react";
import {
  resetA11ySettings,
  setA11ySetting,
  useA11ySettings,
} from "../lib/a11y.js";
import { setMotionPaused, useMotionPaused } from "../lib/motion.js";

const THEMES = [
  { value: "system", label: "System", hint: "System, match my device" },
  { value: "light", label: "Light", hint: "Light" },
  { value: "dark", label: "Dark", hint: "Dark" },
];

const TEXT_SIZES = [
  { value: "default", label: "A", hint: "Default text size" },
  { value: "large", label: "A+", hint: "Large text" },
  { value: "larger", label: "A++", hint: "Larger text" },
];

function Choices({ label, options, value, onChange }) {
  const id = useId();
  return (
    <div className="a11y-panel__row a11y-panel__row--stack">
      <span id={id}>{label}</span>
      <div className="a11y-sizes" role="radiogroup" aria-labelledby={id}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={value === option.value}
            aria-label={option.hint}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Switch({ label, description, checked, onChange }) {
  const id = useId();
  return (
    <div className="a11y-panel__row">
      <div>
        <label htmlFor={id}>{label}</label>
        <p>{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        className="a11y-switch"
        onClick={() => onChange(!checked)}
      >
        <span aria-hidden="true" />
      </button>
    </div>
  );
}

/** A nav button that opens display settings: theme, text size, contrast, a plainer font, underlined links, the standard cursor and motion. */
export default function AccessibilityPanel() {
  const settings = useA11ySettings();
  const paused = useMotionPaused();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);
  const panelId = useId();

  /* Other parts of the page can open the panel with: window.dispatchEvent(new Event("a11y:open")) */
  useEffect(() => {
    const openFromPage = () => {
      setOpen(true);
      buttonRef.current?.scrollIntoView({ block: "nearest" });
      buttonRef.current?.focus({ preventScroll: true });
      buttonRef.current?.classList.add("a11y-btn--ping");
      window.setTimeout(() => buttonRef.current?.classList.remove("a11y-btn--ping"), 1600);
    };
    window.addEventListener("a11y:open", openFromPage);
    return () => window.removeEventListener("a11y:open", openFromPage);
  }, []);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event) => {
      if (!wrapRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div className="a11y-nav" ref={wrapRef}>
      <button
        ref={buttonRef}
        type="button"
        className="a11y-btn a11y-btn--icon"
        data-tooltip="Accessibility settings"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="10.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="7" r="1.6" fill="currentColor" />
          <path
            d="M7 9.6l5 1.2 5-1.2M12 10.8v3.4l-2.6 4.2M12 14.2l2.6 4.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Accessibility</span>
      </button>

      {open && (
        <div
          id={panelId}
          className="a11y-panel"
          role="dialog"
          aria-label="Accessibility settings"
        >
          <div className="a11y-panel__head">
            <h2>Display settings</h2>
            <button
              type="button"
              className="a11y-panel__reset"
              onClick={() => {
                resetA11ySettings();
                setMotionPaused(false);
              }}
            >
              Reset to default
            </button>
          </div>

          <Choices
            label="Theme"
            options={THEMES}
            value={settings.theme}
            onChange={(value) => setA11ySetting("theme", value)}
          />
          <Choices
            label="Text size"
            options={TEXT_SIZES}
            value={settings.text}
            onChange={(value) => setA11ySetting("text", value)}
          />

          <Switch
            label="High contrast"
            description="Stronger text colours, no background patterns."
            checked={settings.contrast === "high"}
            onChange={(on) =>
              setA11ySetting("contrast", on ? "high" : "default")
            }
          />
          <Switch
            label="Readable font"
            description="Plain lettering with wider spacing."
            checked={settings.font === "readable"}
            onChange={(on) =>
              setA11ySetting("font", on ? "readable" : "default")
            }
          />
          <Switch
            label="Underline links"
            description="Make every link easy to spot."
            checked={settings.links === "underline"}
            onChange={(on) =>
              setA11ySetting("links", on ? "underline" : "default")
            }
          />
          <Switch
            label="Standard cursor"
            description="Remove the dotted circle around your pointer."
            checked={settings.cursor === "native"}
            onChange={(on) =>
              setA11ySetting("cursor", on ? "native" : "custom")
            }
          />
          <Switch
            label="Stop animations"
            description="Freeze motion across the site."
            checked={paused}
            onChange={setMotionPaused}
          />
        </div>
      )}
    </div>
  );
}
