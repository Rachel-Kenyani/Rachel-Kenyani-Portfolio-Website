import { setA11ySetting, useA11ySettings } from "../lib/a11y.js";

/** A sun or moon button that switches between the light and dark themes. */
export default function ThemeButton() {
  const { scheme } = useA11ySettings();
  const next = scheme === "dark" ? "light" : "dark";
  const label = `Switch to ${next} mode`;

  return (
    <button
      type="button"
      className="a11y-btn a11y-btn--icon theme-btn"
      data-tooltip={label}
      onClick={() => setA11ySetting("theme", next)}
    >
      <svg
        viewBox="1.5 1.5 21 21"
        width="22"
        height="22"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path className="theme-btn__moon" d="M20 14.2A8.3 8.3 0 0 1 9.8 4 8.3 8.3 0 1 0 20 14.2Z" />
        <g className="theme-btn__sun">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
        </g>
      </svg>
      <span>{label}</span>
    </button>
  );
}
