/** Hand-drawn style line illustrations for the five steps in "How I design". */
const common = {
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function FrameIcon() {
  return (
    <svg {...common}>
      <path d="M12 22V12h10M42 12h10v10M52 42v10H42M22 52H12V42" />
      <circle cx="32" cy="32" r="9" />
      <circle cx="32" cy="32" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function ResearchIcon() {
  return (
    <svg {...common}>
      <path d="M10 16h28v18H22l-8 7v-7h-4z" />
      <path d="M44 26h10v16h-4v6l-7-6H30v-4" />
      <path d="M17 23h14M17 28h9" />
    </svg>
  );
}

export function SystemIcon() {
  return (
    <svg {...common}>
      <rect x="10" y="10" width="18" height="18" rx="4" />
      <rect x="36" y="10" width="18" height="18" rx="9" />
      <rect x="10" y="36" width="18" height="18" rx="9" />
      <path d="M36 36h18v18H36z" strokeDasharray="3 4" />
    </svg>
  );
}

export function BuildIcon() {
  return (
    <svg {...common}>
      <rect x="8" y="12" width="48" height="36" rx="5" />
      <path d="M8 20h48" />
      <path d="M24 30l-6 5 6 5M40 30l6 5-6 5M34 28l-4 14" />
      <path d="M24 54h16" />
    </svg>
  );
}

export function IterateIcon() {
  return (
    <svg {...common}>
      <path d="M50 30a18 18 0 1 0-4 14" />
      <path d="M52 20v10H42" />
      <path d="M24 38v-6M31 38v-11M38 38v-8" />
    </svg>
  );
}

export function AccessIcon() {
  return (
    <svg {...common}>
      <circle cx="32" cy="32" r="22" />
      <circle cx="32" cy="20" r="3" fill="currentColor" />
      <path d="M20 27l12 3 12-3M32 30v8l-6 10M32 38l6 10" />
    </svg>
  );
}
