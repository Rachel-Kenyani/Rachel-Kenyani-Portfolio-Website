/** The home page's sections, in page order. The home menu uses the hashes; other pages prefix "/". */
export const HOME_SECTIONS = [
  { label: "Home", hash: "#top" },
  { label: "About Me", hash: "#about" },
  { label: "Selected Work", hash: "#work" },
  { label: "Experience", hash: "#experience" },
  { label: "Testimonials", hash: "#testimonials" },
  { label: "Let's talk", hash: "#contact" },
];

/** Menu links for the home page (in-page) or any other page (back to the home page's sections). */
export const homeMenuLinks = (fromHome) =>
  HOME_SECTIONS.map(({ label, hash }) => ({
    label,
    href: fromHome ? hash : hash === "#top" ? "/" : `/${hash}`,
  }));
